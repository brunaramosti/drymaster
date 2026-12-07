/* Painel de preços da Drymaster (admin.html) */
(function () {
  "use strict";
  const API = (window.SITE && SITE.apiPrecos ? SITE.apiPrecos : "").replace(/\/api\/precos$/, "");
  const CHAVE = "drymaster-admin-sessao";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const telas = ["#tela-ativar", "#tela-login", "#tela-precos", "#tela-conta"];
  const mostrar = (id) => { telas.forEach((t) => ($(t).hidden = t !== id)); $("#carregando").hidden = true; $("#adm-user").hidden = !(id === "#tela-precos" || id === "#tela-conta"); };
  const aviso = (onde, tipo, texto) => { $(onde).innerHTML = texto ? `<div class="msg ${tipo}">${texto}</div>` : ""; };

  let sessao = null;          // {token, usuario, expira}
  let precos = {};            // id -> {preco, precoDe, unidade, oferta, atualizadoEm, atualizadoPor}
  let salvo = {};             // cópia do que está no banco
  const alterados = new Set();
  const invalidos = new Set();
  let modo = "ofertas";

  async function api(caminho, opcoes = {}) {
    const h = { "Content-Type": "application/json" };
    if (sessao) h.Authorization = "Bearer " + sessao.token;
    let r;
    try { r = await fetch(API + caminho, { ...opcoes, headers: h, cache: "no-store" }); }
    catch (_) { throw Object.assign(new Error("Sem conexão com o servidor. Verifique a internet e tente de novo."), { status: 0 }); }
    const d = await r.json().catch(() => ({}));
    if (r.status === 401 && sessao) { encerrar("Sua sessão expirou. Entre novamente."); }
    if (!r.ok) throw Object.assign(new Error(d.erro || "Erro " + r.status), { status: r.status });
    return d;
  }

  function guardarSessao(s) { sessao = s; localStorage.setItem(CHAVE, JSON.stringify(s)); }
  function encerrar(msg) {
    sessao = null; localStorage.removeItem(CHAVE);
    mostrar("#tela-login"); aviso("#msg-login", msg ? "info" : "", msg || "");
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
  const quando = (iso) => iso ? new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";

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
        <td data-l="Atualizado" class="quando">${x.atualizadoEm ? esc(quando(x.atualizadoEm)) + (x.atualizadoPor ? "<br>" + esc(x.atualizadoPor) : "") : ""}</td>
      </tr>`;
    }).join("") : `<tr><td colspan="7" class="vazio">${modo === "ofertas" && !q && !cat ? 'Nenhum produto em oferta. Clique em "Todos os produtos" e marque a caixa Oferta.' : "Nenhum produto encontrado."}</td></tr>`;
  }

  function atualizarStatus() {
    $("#salvar").disabled = !alterados.size || invalidos.size > 0;
    const st = $("#status");
    st.className = "status" + (alterados.size ? " pend" : "");
    st.textContent = invalidos.size ? "Corrija os valores em vermelho" : alterados.size ? `${alterados.size} produto(s) alterado(s), não salvo(s)` : "Tudo salvo";
  }

  async function carregarPrecos() {
    const d = await api("/api/admin/precos");
    precos = {}; d.itens.forEach((x) => (precos[x.id] = x));
    salvo = JSON.parse(JSON.stringify(precos));
    alterados.clear(); invalidos.clear();
    desenhar(); atualizarStatus();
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
      const itens = [...alterados].map((id) => { const x = precos[id]; return { id, preco: x.preco ?? null, precoDe: x.precoDe ?? null, unidade: x.unidade || "", oferta: !!x.oferta }; });
      await api("/api/admin/precos", { method: "PUT", body: JSON.stringify({ itens }) });
      await carregarPrecos();
      aviso("#msg-precos", "ok", `Preços salvos! O site mostra os valores novos em até 1 minuto.`);
    } catch (e) {
      if (e.status !== 401) aviso("#msg-precos", "erro", "Não foi possível salvar: " + esc(e.message));
    } finally { btn.textContent = "Salvar preços"; atualizarStatus(); }
  });

  // ---- entrar ----
  async function entrarNoPainel() {
    $("#quem").textContent = "Olá, " + sessao.usuario;
    mostrar("#tela-precos");
    aviso("#msg-precos", "", "");
    try { await carregarPrecos(); } catch (e) { if (e.status !== 401) aviso("#msg-precos", "erro", esc(e.message)); }
  }

  $("#form-login").addEventListener("submit", async (e) => {
    e.preventDefault(); aviso("#msg-login", "info", "Entrando...");
    try {
      guardarSessao(await api("/api/login", { method: "POST", body: JSON.stringify({ usuario: $("#l-usuario").value, senha: $("#l-senha").value }) }));
      $("#l-senha").value = ""; aviso("#msg-login", "", ""); entrarNoPainel();
    } catch (err) { aviso("#msg-login", "erro", esc(err.message)); }
  });

  $("#form-ativar").addEventListener("submit", async (e) => {
    e.preventDefault();
    if ($("#a-senha").value !== $("#a-senha2").value) return aviso("#msg-ativar", "erro", "As senhas não são iguais.");
    aviso("#msg-ativar", "info", "Ativando...");
    try {
      guardarSessao(await api("/api/setup", { method: "POST", body: JSON.stringify({ codigo: $("#a-codigo").value, usuario: $("#a-usuario").value, senha: $("#a-senha").value }) }));
      aviso("#msg-ativar", "", ""); entrarNoPainel();
    } catch (err) { aviso("#msg-ativar", "erro", esc(err.message)); }
  });

  $("#sair").addEventListener("click", async () => {
    if (alterados.size && !confirm("Há preços alterados que não foram salvos. Sair mesmo assim?")) return;
    try { await api("/api/admin/sair", { method: "POST" }); } catch (_) {}
    alterados.clear(); encerrar();
  });

  // ---- minha conta ----
  async function listarUsuarios() {
    try {
      const d = await api("/api/admin/usuarios");
      $("#lista-usuarios").innerHTML = d.usuarios.map((u) => `<li><span><strong>${esc(u.usuario)}</strong>${u.usuario === d.eu ? " <small>(você)</small>" : ""}<br><small>desde ${esc(new Date(u.criadoEm).toLocaleDateString("pt-BR"))}</small></span>${u.usuario === d.eu ? "" : `<button class="btn btn-outline btn-sm" data-remover="${esc(u.usuario)}">Remover</button>`}</li>`).join("");
    } catch (e) { if (e.status !== 401) aviso("#msg-lista", "erro", esc(e.message)); }
  }
  $("#lista-usuarios").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-remover]"); if (!b) return;
    if (!confirm(`Remover o acesso de "${b.dataset.remover}"? A pessoa sai do painel na hora.`)) return;
    try { await api("/api/admin/usuarios/" + encodeURIComponent(b.dataset.remover), { method: "DELETE" }); aviso("#msg-lista", "ok", "Usuário removido."); listarUsuarios(); }
    catch (err) { if (err.status !== 401) aviso("#msg-lista", "erro", esc(err.message)); }
  });
  $("#abrir-conta").addEventListener("click", () => { mostrar("#tela-conta"); aviso("#msg-lista", "", ""); listarUsuarios(); });
  $("#fechar-conta").addEventListener("click", () => mostrar("#tela-precos"));
  $("#form-senha").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/admin/senha", { method: "POST", body: JSON.stringify({ atual: $("#s-atual").value, nova: $("#s-nova").value }) });
      e.target.reset(); aviso("#msg-senha", "ok", "Senha alterada.");
    } catch (err) { if (err.status !== 401) aviso("#msg-senha", "erro", esc(err.message)); }
  });
  $("#form-usuario").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/admin/usuarios", { method: "POST", body: JSON.stringify({ usuario: $("#u-usuario").value, senha: $("#u-senha").value }) });
      aviso("#msg-usuario", "ok", "Usuário criado: " + esc($("#u-usuario").value.trim().toLowerCase())); e.target.reset(); listarUsuarios();
    } catch (err) { if (err.status !== 401) aviso("#msg-usuario", "erro", esc(err.message)); }
  });

  window.addEventListener("beforeunload", (e) => { if (alterados.size) { e.preventDefault(); e.returnValue = ""; } });

  // ---- início ----
  (async () => {
    try { const s = JSON.parse(localStorage.getItem(CHAVE)); if (s && s.token && s.expira > Date.now()) sessao = s; } catch (_) {}
    if (sessao) return entrarNoPainel();
    try {
      const st = await api("/api/status");
      mostrar(st.configurado ? "#tela-login" : "#tela-ativar");
    } catch (e) {
      $("#carregando").className = "msg erro"; $("#carregando").textContent = e.message;
    }
  })();
})();
