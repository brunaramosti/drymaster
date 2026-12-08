/* Painel de preços da Drymaster (admin.html)
   Os preços ficam no arquivo assets/js/precos.js do repositório no GitHub.
   O painel lê e grava esse arquivo pela API do GitHub, usando a chave de acesso
   (token) de quem tem permissão de escrita no repositório. */
(function () {
  "use strict";
  const ARQUIVO = "assets/js/precos.js";
  const CHAVE = "drymaster-admin-github";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mostrar = (id) => { ["#tela-login", "#tela-precos"].forEach((t) => ($(t).hidden = t !== id)); $("#carregando").hidden = true; $("#adm-user").hidden = id !== "#tela-precos"; };
  const aviso = (onde, tipo, texto) => { $(onde).innerHTML = texto ? `<div class="msg ${tipo}">${texto}</div>` : ""; };

  // Repositório: descoberto pelo endereço do site (dono.github.io/repositorio).
  // Se o site estiver em domínio próprio, informe na tela de entrada (fica guardado).
  function repoDoEndereco() {
    const m = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
    if (!m) return "";
    const pasta = location.pathname.split("/").filter(Boolean)[0];
    return m[1] + "/" + (pasta && !pasta.endsWith(".html") ? pasta : m[1] + ".github.io");
  }

  let con = null;             // {token, repo, ramo, login}
  let precos = {};            // id -> {preco, precoDe, unidade, oferta}
  let salvo = {};
  let sha = null;             // versão do arquivo no GitHub
  const alterados = new Set();
  const invalidos = new Set();
  let modo = "ofertas";

  async function gh(caminho, opcoes = {}) {
    let r;
    try {
      r = await fetch("https://api.github.com" + caminho, {
        ...opcoes, cache: "no-store",
        headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + con.token, "X-GitHub-Api-Version": "2022-11-28", ...(opcoes.body ? { "Content-Type": "application/json" } : {}) }
      });
    } catch (_) { throw Object.assign(new Error("Sem conexão com o GitHub. Verifique a internet e tente de novo."), { status: 0 }); }
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      const msg = r.status === 401 ? "Chave de acesso inválida ou vencida. Gere uma nova chave no GitHub."
        : r.status === 403 ? "A chave não tem permissão para alterar este repositório (precisa de Contents: Read and write)."
        : r.status === 404 ? "Repositório ou arquivo não encontrado. Confira o nome do repositório e se a chave dá acesso a ele."
        : r.status === 409 || r.status === 422 && /sha/i.test(d.message || "") ? "Os preços foram alterados em outro lugar enquanto você editava."
        : d.message || "Erro " + r.status;
      throw Object.assign(new Error(msg), { status: r.status });
    }
    return d;
  }

  // ---- arquivo precos.js <-> objeto ----
  const deB64 = (b) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, "")), (c) => c.charCodeAt(0)));
  function paraB64(txt) {
    const bytes = new TextEncoder().encode(txt); let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function lerArquivo(txt) {
    const ini = txt.indexOf("{", txt.indexOf("window.PRECOS")), fim = txt.lastIndexOf("}");
    if (ini < 0 || fim < ini) return {};
    return JSON.parse(txt.slice(ini, fim + 1).replace(/,(\s*[}\]])/g, "$1"));
  }
  function gerarArquivo(obj) {
    const ordem = PRODUTOS.map((p) => p.id).concat(Object.keys(obj).filter((id) => !PRODUTOS.some((p) => p.id === id)));
    const linhas = ordem.filter((id) => obj[id]).map((id) => {
      const x = obj[id], o = {};
      if (x.preco != null) o.preco = x.preco;
      if (x.precoDe != null) o.precoDe = x.precoDe;
      if (x.unidade) o.unidade = x.unidade;
      if (x.oferta) o.oferta = true;
      return Object.keys(o).length ? `  ${JSON.stringify(id)}: { ${Object.entries(o).map(([k, v]) => JSON.stringify(k) + ": " + JSON.stringify(v)).join(", ")} }` : null;
    }).filter(Boolean);
    return `/* Preços e ofertas do site.
   Editado pela página admin.html (salva direto aqui no GitHub).
   preco / precoDe em reais (precoDe aparece riscado), unidade opcional, oferta true/false. */
window.PRECOS = {
${linhas.join(",\n")}
};
`;
  }

  // ---- números ----
  function lerNumero(txt) {
    let t = String(txt).replace(/R\$|\s/g, "");
    if (!t) return null;
    if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
    const n = Number(t);
    return isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : NaN;
  }
  const mostrarNumero = (n) => (n || n === 0 ? Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "");

  // ---- tabela ----
  const sel = $("#filtro-cat");
  Object.entries(window.CATEGORIAS).forEach(([k, v]) => sel.insertAdjacentHTML("beforeend", `<option value="${k}">${esc(v)}</option>`));

  function desenhar() {
    const q = $("#busca").value.trim().toLowerCase(), cat = sel.value;
    const lista = PRODUTOS.filter((p) => {
      const x = precos[p.id] || {};
      return (!cat || p.categoria === cat) && (!q || p.nome.toLowerCase().includes(q)) && (modo === "todos" || x.oferta || alterados.has(p.id));
    });
    $("#linhas").innerHTML = lista.length ? lista.map((p) => {
      const x = precos[p.id] || {};
      return `<tr data-id="${p.id}" class="${alterados.has(p.id) ? "mudou" : ""}">
        <td><img class="thumb" src="${p.img}" alt="" loading="lazy"></td>
        <td class="nome"><strong>${esc(p.nome)}</strong><small>${esc(CATEGORIAS[p.categoria])}</small></td>
        <td data-l="Preço"><div class="money"><span>R$</span><input data-campo="preco" inputmode="decimal" value="${mostrarNumero(x.preco)}" placeholder="0,00"></div></td>
        <td data-l="Preço de"><div class="money"><span>R$</span><input data-campo="precoDe" inputmode="decimal" value="${mostrarNumero(x.precoDe)}" placeholder="0,00"></div></td>
        <td data-l="Unidade"><input class="un" data-campo="unidade" value="${esc(x.unidade || "")}" placeholder="un" maxlength="40"></td>
        <td data-l="Oferta"><div class="of"><input type="checkbox" data-campo="oferta" ${x.oferta ? "checked" : ""} aria-label="Oferta"></div></td>
      </tr>`;
    }).join("") : `<tr><td colspan="6" class="vazio">${modo === "ofertas" && !q && !cat ? 'Nenhum produto em oferta. Clique em "Todos os produtos" e marque a caixa Oferta.' : "Nenhum produto encontrado."}</td></tr>`;
  }

  function atualizarStatus() {
    $("#salvar").disabled = !alterados.size || invalidos.size > 0;
    const st = $("#status");
    st.className = "status" + (alterados.size ? " pend" : "");
    st.textContent = invalidos.size ? "Corrija os valores em vermelho" : alterados.size ? `${alterados.size} produto(s) alterado(s), não salvo(s)` : "Tudo salvo";
  }

  async function carregarPrecos() {
    const d = await gh(`/repos/${con.repo}/contents/${ARQUIVO}?ref=${encodeURIComponent(con.ramo)}`);
    sha = d.sha;
    precos = lerArquivo(deB64(d.content));
    salvo = JSON.parse(JSON.stringify(precos));
    alterados.clear(); invalidos.clear();
    desenhar(); atualizarStatus();
    gh(`/repos/${con.repo}/commits?path=${ARQUIVO}&sha=${encodeURIComponent(con.ramo)}&per_page=1`).then((c) => {
      if (!c[0]) return;
      const quem = c[0].author ? c[0].author.login : c[0].commit.author.name;
      $("#ultima").textContent = `Última alteração: ${new Date(c[0].commit.author.date).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })} por ${quem}`;
    }).catch(() => {});
  }

  $("#linhas").addEventListener("input", (e) => {
    const el = e.target, campo = el.dataset.campo; if (!campo) return;
    const tr = el.closest("tr"), id = tr.dataset.id;
    const x = precos[id] = precos[id] || {};
    if (campo === "oferta") x.oferta = el.checked;
    else if (campo === "unidade") x.unidade = el.value.trim();
    else {
      const n = lerNumero(el.value);
      el.parentElement.classList.toggle("invalido", Number.isNaN(n));
      if (Number.isNaN(n)) invalidos.add(id + campo); else { invalidos.delete(id + campo); x[campo] = n; }
    }
    const a = salvo[id] || {}, igual = (a.preco ?? null) === (x.preco ?? null) && (a.precoDe ?? null) === (x.precoDe ?? null) && (a.unidade || "") === (x.unidade || "") && !!a.oferta === !!x.oferta;
    if (igual) alterados.delete(id); else alterados.add(id);
    tr.classList.toggle("mudou", !igual);
    atualizarStatus();
  });
  $("#linhas").addEventListener("focusout", (e) => {
    const el = e.target; if (el.dataset.campo !== "preco" && el.dataset.campo !== "precoDe") return;
    const n = lerNumero(el.value); if (!Number.isNaN(n)) el.value = mostrarNumero(n);
  });
  $("#busca").addEventListener("input", desenhar);
  sel.addEventListener("input", desenhar);
  document.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
    modo = b.dataset.modo; document.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("on", x === b)); desenhar();
  }));

  $("#salvar").addEventListener("click", async () => {
    const btn = $("#salvar"); btn.disabled = true; btn.textContent = "Salvando...";
    try {
      const r = await gh(`/repos/${con.repo}/contents/${ARQUIVO}`, {
        method: "PUT",
        body: JSON.stringify({ message: "Atualiza precos e ofertas", content: paraB64(gerarArquivo(precos)), sha, branch: con.ramo })
      });
      sha = r.content.sha;
      salvo = JSON.parse(JSON.stringify(precos)); alterados.clear(); desenhar();
      aviso("#msg-precos", "ok", "Preços salvos! O site mostra os valores novos em alguns minutos (normalmente até 10).");
      $("#ultima").textContent = "Última alteração: agora por " + con.login;
    } catch (e) {
      if (e.status === 409 || e.status === 422) aviso("#msg-precos", "erro", esc(e.message) + ' <button class="btn btn-outline btn-sm" id="recarregar">Recarregar preços</button>');
      else aviso("#msg-precos", "erro", "Não foi possível salvar: " + esc(e.message));
    } finally { btn.textContent = "Salvar preços"; atualizarStatus(); }
  });
  $("#msg-precos").addEventListener("click", (e) => {
    if (e.target.id === "recarregar") { aviso("#msg-precos", "", ""); carregarPrecos().catch((err) => aviso("#msg-precos", "erro", esc(err.message))); }
  });

  // ---- entrar ----
  async function conectar(dados) {
    con = dados;
    const r = await gh(`/repos/${con.repo}`);
    con.ramo = r.default_branch || "main";
    if (r.permissions && !r.permissions.push) throw Object.assign(new Error("Esta conta do GitHub não tem permissão de escrita neste repositório."), { status: 403 });
    const eu = await gh("/user").catch(() => null);
    con.login = eu ? eu.login : "";
    await carregarPrecos();
    $("#quem").textContent = (con.login ? con.login + " · " : "") + con.repo;
    mostrar("#tela-precos");
  }

  // Repositório e link já preenchido para criar a chave
  const lerRepo = () => $("#l-repo").value.trim().replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$|\/+$/g, "");
  function atualizarRepo() {
    const repo = lerRepo(), ok = /^[\w.-]+\/[\w.-]+$/.test(repo);
    $("#repo-atual").textContent = ok ? repo : "não informado";
    $("#nome-repo").textContent = ok ? repo.split("/")[1] : "o repositório do site";
    const q = new URLSearchParams({ name: "Painel de precos Drymaster", description: "Usada pela pagina admin.html para salvar os precos do site", expires_in: "366", contents: "write" });
    if (ok) q.set("target_name", repo.split("/")[0]);
    $("#link-chave").href = "https://github.com/settings/personal-access-tokens/new?" + q.toString();
    if (!ok) { $("#campo-repo").hidden = false; $("#repo-linha").hidden = true; }
  }
  $("#l-repo").addEventListener("input", atualizarRepo);
  $("#trocar-repo").addEventListener("click", () => { $("#campo-repo").hidden = false; $("#repo-linha").hidden = true; $("#l-repo").focus(); });

  $("#form-login").addEventListener("submit", async (e) => {
    e.preventDefault();
    const token = $("#l-token").value.trim(), repo = lerRepo();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) { $("#campo-repo").hidden = false; return aviso("#msg-login", "erro", "Informe o repositório no formato dono/nome, por exemplo: empresa/drymaster."); }
    aviso("#msg-login", "info", "Conectando ao GitHub...");
    try {
      await conectar({ token, repo });
      localStorage.setItem(CHAVE, JSON.stringify({ token, repo }));
      $("#l-token").value = ""; aviso("#msg-login", "", "");
    } catch (err) { con = null; aviso("#msg-login", "erro", esc(err.message)); }
  });

  $("#sair").addEventListener("click", () => {
    if (alterados.size && !confirm("Há preços alterados que não foram salvos. Sair mesmo assim?")) return;
    const repo = con && con.repo;
    alterados.clear(); con = null; localStorage.removeItem(CHAVE);
    if (repo) localStorage.setItem(CHAVE + "-repo", repo);
    mostrar("#tela-login"); aviso("#msg-login", "info", "Você saiu. A chave foi apagada deste navegador.");
  });

  window.addEventListener("beforeunload", (e) => { if (alterados.size) { e.preventDefault(); e.returnValue = ""; } });

  // ---- início ----
  (async () => {
    let guardado = null;
    try { guardado = JSON.parse(localStorage.getItem(CHAVE)); } catch (_) {}
    $("#l-repo").value = (guardado && guardado.repo) || localStorage.getItem(CHAVE + "-repo") || repoDoEndereco();
    atualizarRepo();
    if (guardado && guardado.token) {
      try { await conectar(guardado); return; }
      catch (e) {
        con = null; mostrar("#tela-login");
        if (e.status === 401) { localStorage.removeItem(CHAVE); aviso("#msg-login", "info", "Sua chave venceu ou foi apagada. Crie uma nova no passo 1 e cole aqui."); }
        else aviso("#msg-login", "erro", esc(e.message));
        return;
      }
    }
    mostrar("#tela-login");
  })();
})();
