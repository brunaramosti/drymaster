/* API de preços da Drymaster (Cloudflare Worker + D1)
   Público:  GET  /api/precos                 -> preços e ofertas para o site
             GET  /api/status                 -> se o painel já tem usuário
   Login:    POST /api/setup  {codigo, usuario, senha}   (só funciona uma vez, sem usuários)
             POST /api/login  {usuario, senha}           -> {token}
   Painel (Authorization: Bearer <token>):
             GET  /api/admin/eu
             GET  /api/admin/precos
             PUT  /api/admin/precos  {itens:[{id, preco, precoDe, unidade, oferta}]}
             POST /api/admin/senha   {atual, nova}
             GET  /api/admin/usuarios                    (lista usuários)
             POST /api/admin/usuarios {usuario, senha}   (cria outro usuário)
             DELETE /api/admin/usuarios/<usuario>        (remove outro usuário)
             POST /api/admin/sair                                                   */

const SESSAO_MS = 12 * 60 * 60 * 1000;     // 12 horas
const JANELA_FALHAS_MS = 15 * 60 * 1000;   // 15 minutos
const MAX_FALHAS = 5;
const ITERACOES = 100000;

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const agoraISO = () => new Date().toISOString().replace(/\.\d{3}Z$/, "Z");

async function sha256(txt) { return hex(await crypto.subtle.digest("SHA-256", enc.encode(txt))); }
async function hashSenha(senha, saltHex) {
  const chave = await crypto.subtle.importKey("raw", enc.encode(senha), "PBKDF2", false, ["deriveBits"]);
  const salt = Uint8Array.from(saltHex.match(/../g).map((h) => parseInt(h, 16)));
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERACOES }, chave, 256));
}
function iguais(a, b) {
  const x = enc.encode(String(a)), y = enc.encode(String(b));
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}
const aleatorio = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));

class Erro extends Error { constructor(status, msg) { super(msg); this.status = status; } }

function origensPermitidas(env) {
  return String(env.ORIGENS || "").split(",").map((s) => s.trim()).filter(Boolean);
}
function cors(req, env, publico) {
  const origem = req.headers.get("Origin");
  const h = { "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Max-Age": "86400", Vary: "Origin" };
  if (publico) h["Access-Control-Allow-Origin"] = "*";
  else if (origem && origensPermitidas(env).includes(origem)) h["Access-Control-Allow-Origin"] = origem;
  return h;
}
function json(dados, status = 200, extra = {}) {
  return new Response(JSON.stringify(dados), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra } });
}
async function corpo(req) {
  try { return await req.json(); } catch { throw new Erro(400, "Dados inválidos."); }
}

function validarUsuario(u) {
  u = String(u || "").trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,40}$/.test(u)) throw new Erro(400, "Usuário deve ter de 3 a 40 letras, números, ponto, hífen ou sublinhado.");
  return u;
}
function validarSenha(s) {
  s = String(s || "");
  if (s.length < 8 || s.length > 200) throw new Erro(400, "A senha deve ter pelo menos 8 caracteres.");
  return s;
}

async function criarUsuario(env, usuario, senha) {
  const salt = aleatorio(16);
  await env.DB.prepare("INSERT INTO usuarios (usuario, senha_hash, salt, criado_em) VALUES (?, ?, ?, ?)")
    .bind(usuario, await hashSenha(senha, salt), salt, agoraISO()).run();
}
async function abrirSessao(env, usuario) {
  const token = aleatorio(32);
  const expira = Date.now() + SESSAO_MS;
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sessoes WHERE expira < ?").bind(Date.now()),
    env.DB.prepare("INSERT INTO sessoes (token_hash, usuario, expira) VALUES (?, ?, ?)").bind(await sha256(token), usuario, expira)
  ]);
  return { token, usuario, expira };
}
async function autenticar(req, env) {
  const m = (req.headers.get("Authorization") || "").match(/^Bearer ([a-f0-9]{64})$/);
  if (!m) throw new Erro(401, "Faça login novamente.");
  const s = await env.DB.prepare("SELECT usuario, expira FROM sessoes WHERE token_hash = ?").bind(await sha256(m[1])).first();
  if (!s || s.expira < Date.now()) throw new Erro(401, "Sua sessão expirou. Faça login novamente.");
  return { usuario: s.usuario, tokenHash: await sha256(m[1]) };
}

function numero(v, campo) {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  if (!isFinite(n) || n < 0 || n > 10000000) throw new Erro(400, `Valor inválido em ${campo}.`);
  return Math.round(n * 100) / 100;
}

async function rotas(req, env, url) {
  const p = url.pathname.replace(/\/+$/, "");
  const m = req.method;

  if (p === "/api/precos" && m === "GET") {
    const { results } = await env.DB.prepare("SELECT id, preco, preco_de, unidade, oferta, atualizado_em FROM precos").all();
    const precos = {};
    let atualizado = null;
    for (const r of results) {
      const x = {};
      if (r.preco !== null) x.preco = r.preco;
      if (r.preco_de !== null) x.precoDe = r.preco_de;
      if (r.unidade) x.unidade = r.unidade;
      if (r.oferta) x.oferta = true;
      precos[r.id] = x;
      if (!atualizado || r.atualizado_em > atualizado) atualizado = r.atualizado_em;
    }
    return json({ precos, atualizado }, 200, { "Cache-Control": "public, max-age=30" });
  }

  if (p === "/api/status" && m === "GET") {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM usuarios").first();
    return json({ configurado: r.n > 0 });
  }

  if (p === "/api/setup" && m === "POST") {
    const d = await corpo(req);
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM usuarios").first();
    if (r.n > 0) throw new Erro(403, "O painel já foi configurado. Use o login.");
    const chave = "setup:" + (req.headers.get("CF-Connecting-IP") || "?");
    const desde = Date.now() - JANELA_FALHAS_MS;
    const f = await env.DB.prepare("SELECT COUNT(*) AS n FROM falhas_login WHERE chave = ? AND quando > ?").bind(chave, desde).first();
    if (f.n >= MAX_FALHAS) throw new Erro(429, "Muitas tentativas. Aguarde 15 minutos e tente de novo.");
    const codigoCerto = String(env.SETUP_CODE || "").trim().toUpperCase();
    if (!codigoCerto || !iguais(String(d.codigo || "").trim().toUpperCase(), codigoCerto)) {
      await env.DB.prepare("INSERT INTO falhas_login (chave, quando) VALUES (?, ?)").bind(chave, Date.now()).run();
      throw new Erro(403, "Código de ativação incorreto.");
    }
    const usuario = validarUsuario(d.usuario), senha = validarSenha(d.senha);
    await criarUsuario(env, usuario, senha);
    return json(await abrirSessao(env, usuario), 201);
  }

  if (p === "/api/login" && m === "POST") {
    const d = await corpo(req);
    const usuario = String(d.usuario || "").trim().toLowerCase();
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    const desde = Date.now() - JANELA_FALHAS_MS;
    const f = await env.DB.prepare("SELECT SUM(chave = ?) AS porUsuario, SUM(chave = ?) AS porIp FROM falhas_login WHERE chave IN (?, ?) AND quando > ?")
      .bind("u:" + usuario, "ip:" + ip, "u:" + usuario, "ip:" + ip, desde).first();
    if ((f.porUsuario || 0) >= MAX_FALHAS || (f.porIp || 0) >= MAX_FALHAS * 2) throw new Erro(429, "Muitas tentativas. Aguarde 15 minutos e tente de novo.");
    const u = await env.DB.prepare("SELECT usuario, senha_hash, salt FROM usuarios WHERE usuario = ?").bind(usuario).first();
    // calcula o hash mesmo sem usuário, para o tempo de resposta não revelar quem existe
    const calculado = await hashSenha(String(d.senha || ""), u ? u.salt : "00000000000000000000000000000000");
    const ok = u && iguais(calculado, u.senha_hash);
    if (!ok) {
      await env.DB.batch([
        env.DB.prepare("DELETE FROM falhas_login WHERE quando < ?").bind(desde),
        env.DB.prepare("INSERT INTO falhas_login (chave, quando) VALUES (?, ?), (?, ?)").bind("u:" + usuario, Date.now(), "ip:" + ip, Date.now())
      ]);
      throw new Erro(401, "Usuário ou senha incorretos.");
    }
    await env.DB.prepare("DELETE FROM falhas_login WHERE chave = ?").bind("u:" + usuario).run();
    return json(await abrirSessao(env, u.usuario));
  }

  if (p.startsWith("/api/admin/")) {
    const s = await autenticar(req, env);

    if (p === "/api/admin/eu" && m === "GET") return json({ usuario: s.usuario });

    if (p === "/api/admin/precos" && m === "GET") {
      const { results } = await env.DB.prepare("SELECT id, preco, preco_de AS precoDe, unidade, oferta, atualizado_em AS atualizadoEm, atualizado_por AS atualizadoPor FROM precos").all();
      return json({ itens: results.map((r) => ({ ...r, oferta: !!r.oferta })) });
    }

    if (p === "/api/admin/precos" && m === "PUT") {
      const d = await corpo(req);
      if (!Array.isArray(d.itens) || d.itens.length > 1000) throw new Erro(400, "Lista de preços inválida.");
      const quando = agoraISO();
      const ops = d.itens.map((it) => {
        const id = String(it.id || "");
        if (!/^[a-z0-9-]{1,80}$/.test(id)) throw new Erro(400, "Produto inválido.");
        const preco = numero(it.preco, "preço"), precoDe = numero(it.precoDe, "preço de");
        const unidade = String(it.unidade || "").trim().slice(0, 40) || null;
        const oferta = it.oferta ? 1 : 0;
        if (preco === null && precoDe === null && !unidade && !oferta) return env.DB.prepare("DELETE FROM precos WHERE id = ?").bind(id);
        return env.DB.prepare(`INSERT INTO precos (id, preco, preco_de, unidade, oferta, atualizado_em, atualizado_por) VALUES (?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET preco = excluded.preco, preco_de = excluded.preco_de, unidade = excluded.unidade, oferta = excluded.oferta,
          atualizado_em = excluded.atualizado_em, atualizado_por = excluded.atualizado_por`).bind(id, preco, precoDe, unidade, oferta, quando, s.usuario);
      });
      if (ops.length) await env.DB.batch(ops);
      return json({ ok: true, salvos: ops.length, atualizadoEm: quando });
    }

    if (p === "/api/admin/senha" && m === "POST") {
      const d = await corpo(req);
      const u = await env.DB.prepare("SELECT senha_hash, salt FROM usuarios WHERE usuario = ?").bind(s.usuario).first();
      if (!u || !iguais(await hashSenha(String(d.atual || ""), u.salt), u.senha_hash)) throw new Erro(400, "A senha atual está incorreta.");
      const nova = validarSenha(d.nova), salt = aleatorio(16);
      await env.DB.batch([
        env.DB.prepare("UPDATE usuarios SET senha_hash = ?, salt = ? WHERE usuario = ?").bind(await hashSenha(nova, salt), salt, s.usuario),
        env.DB.prepare("DELETE FROM sessoes WHERE usuario = ? AND token_hash <> ?").bind(s.usuario, s.tokenHash)
      ]);
      return json({ ok: true });
    }

    if (p === "/api/admin/usuarios" && m === "POST") {
      const d = await corpo(req);
      const usuario = validarUsuario(d.usuario), senha = validarSenha(d.senha);
      const existe = await env.DB.prepare("SELECT 1 FROM usuarios WHERE usuario = ?").bind(usuario).first();
      if (existe) throw new Erro(409, "Esse usuário já existe.");
      await criarUsuario(env, usuario, senha);
      return json({ ok: true }, 201);
    }

    if (p === "/api/admin/usuarios" && m === "GET") {
      const { results } = await env.DB.prepare("SELECT usuario, criado_em AS criadoEm FROM usuarios ORDER BY usuario").all();
      return json({ usuarios: results, eu: s.usuario });
    }

    const rem = p.match(/^\/api\/admin\/usuarios\/([a-z0-9._-]{3,40})$/);
    if (rem && m === "DELETE") {
      const alvo = rem[1];
      if (alvo === s.usuario) throw new Erro(400, "Você não pode remover o seu próprio usuário.");
      const existe = await env.DB.prepare("SELECT 1 FROM usuarios WHERE usuario = ?").bind(alvo).first();
      if (!existe) throw new Erro(404, "Usuário não encontrado.");
      await env.DB.batch([
        env.DB.prepare("DELETE FROM sessoes WHERE usuario = ?").bind(alvo),
        env.DB.prepare("DELETE FROM usuarios WHERE usuario = ?").bind(alvo)
      ]);
      return json({ ok: true });
    }

    if (p === "/api/admin/sair" && m === "POST") {
      await env.DB.prepare("DELETE FROM sessoes WHERE token_hash = ?").bind(s.tokenHash).run();
      return json({ ok: true });
    }
  }

  throw new Erro(404, "Não encontrado.");
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    // só HTTPS: senhas e tokens nunca trafegam sem criptografia
    if (url.protocol !== "https:" && url.hostname !== "localhost") {
      if (req.method === "GET") { url.protocol = "https:"; return Response.redirect(url.toString(), 301); }
      return json({ erro: "Use HTTPS." }, 403);
    }
    const publico = url.pathname.replace(/\/+$/, "") === "/api/precos";
    const h = cors(req, env, publico);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    let res;
    try {
      res = await rotas(req, env, url);
    } catch (e) {
      const status = e instanceof Erro ? e.status : 500;
      if (status === 500) console.error(e);
      res = json({ erro: status === 500 ? "Erro interno. Tente de novo em instantes." : e.message }, status);
    }
    for (const [k, v] of Object.entries(h)) res.headers.set(k, v);
    return res;
  }
};
