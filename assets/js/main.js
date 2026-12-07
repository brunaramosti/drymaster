/* ==========================================================
   Drymaster Drywall — interações do site
   ========================================================== */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const waLink = (numero, texto) => `https://wa.me/${numero}?text=${encodeURIComponent(texto || "Olá! Vim pelo site da Drymaster e gostaria de um orçamento.")}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Cabeçalho com sombra ao rolar */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  const toggle = $(".menu-toggle");
  const nav = $(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.innerHTML = icon(open ? "x" : "menu");
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.innerHTML = icon("menu");
    }));
  }

  /* Modal de WhatsApp (escolha da loja) */
  const modal = $("#wa-modal");
  let msgAtual = "";
  function abrirModal(msg) {
    if (!modal) return;
    msgAtual = msg || "";
    $$(".store-option", modal).forEach((a) => {
      const loja = SITE.lojas.find((l) => l.id === a.dataset.loja);
      const base = msgAtual || `Olá! Vim pelo site e gostaria de falar com a loja de ${loja.cidade}.`;
      a.href = waLink(loja.whatsapp, base);
    });
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function fecharModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-wa]");
    if (t) { e.preventDefault(); abrirModal(t.dataset.msg); }
    if (e.target === modal || e.target.closest(".modal-close")) fecharModal();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharModal(); });

  /* Slider de campanhas */
  $$(".slider").forEach((slider) => {
    const track = $(".slides", slider);
    const slides = $$(".slide", slider);
    const dotsWrap = $(".slider-dots", slider);
    let i = 0, timer;
    slides.forEach((_, n) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", `Ir para o banner ${n + 1}`);
      b.addEventListener("click", () => { go(n); restart(); });
      dotsWrap.appendChild(b);
    });
    const dots = $$("button", dotsWrap);
    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, k) => d.classList.toggle("active", k === i));
    }
    function restart() { clearInterval(timer); timer = setInterval(() => go(i + 1), 5500); }
    $(".prev", slider)?.addEventListener("click", () => { go(i - 1); restart(); });
    $(".next", slider)?.addEventListener("click", () => { go(i + 1); restart(); });
    let x0 = null;
    slider.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); }
      x0 = null;
    });
    go(0); restart();
  });

  /* Preços: vêm da API (painel admin + banco D1). Mostra primeiro a última versão
     guardada no navegador e atualiza assim que a API responde. */
  const CACHE_PRECOS = "drymaster-precos-v1";
  let PRECOS = {};
  let precosEstado = "carregando"; // carregando | ok | erro
  try { const c = JSON.parse(localStorage.getItem(CACHE_PRECOS)); if (c && c.precos) { PRECOS = c.precos; precosEstado = "ok"; } } catch (_) {}
  const redesenhar = [];
  const brl = (v) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const temPreco = (v) => v !== undefined && v !== null && v !== "" && !isNaN(Number(v)) && Number(v) > 0;
  function precoHTML(p, classe) {
    const x = PRECOS[p.id] || {};
    if (!temPreco(x.preco)) return "";
    return `<p class="${classe} has">${temPreco(x.precoDe) ? `<s>De ${brl(x.precoDe)}</s>` : ""}<b>${brl(x.preco)}</b>${x.unidade ? `<small>/ ${esc(x.unidade)}</small>` : ""}</p>`;
  }
  const emOferta = (p) => PRECOS[p.id] && PRECOS[p.id].oferta;

  /* Card de produto (usado na listagem e em relacionados) */
  function cardProduto(p) {
    return `
      <article class="product reveal">
        <a href="produto.html?id=${p.id}" class="product-img" aria-label="${esc(p.nome)}">
          <span class="tag">${esc(CATEGORIAS[p.categoria])}</span>
          ${emOferta(p) ? `<span class="tag green tag-right">Oferta</span>` : ""}
          <img src="${p.img}" alt="${esc(p.nome)}" loading="lazy">
        </a>
        <div class="product-body">
          <h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3>
          <p>${esc(p.resumo)}</p>
          ${precoHTML(p, "product-price")}
          <div class="product-actions">
            <a href="produto.html?id=${p.id}" class="btn btn-outline btn-sm">Detalhes</a>
            <button class="btn btn-primary btn-sm" data-wa data-msg="${esc(`Olá! Gostaria de um orçamento de: ${p.nome}.`)}">${icon("wa")} Orçar</button>
          </div>
        </div>
      </article>`;
  }

  /* Listagem de produtos com filtro e busca */
  const grid = $("#product-grid");
  if (grid && window.PRODUTOS) {
    const chips = $("#filters");
    const busca = $("#busca");
    const vazio = $("#empty");
    const params = new URLSearchParams(location.search);
    let cat = CATEGORIAS[params.get("cat")] ? params.get("cat") : "todos";

    const lista = [["todos", "Todos"], ...Object.entries(CATEGORIAS)];
    chips.innerHTML = lista.map(([k, v]) => `<button class="chip" data-cat="${k}">${v}</button>`).join("");

    function render() {
      const q = (busca.value || "").trim().toLowerCase();
      const itens = PRODUTOS.filter((p) =>
        (cat === "todos" || p.categoria === cat) &&
        (!q || (p.nome + " " + p.resumo).toLowerCase().includes(q)));
      grid.innerHTML = itens.map(cardProduto).join("");
      vazio.style.display = itens.length ? "none" : "block";
      $$(".chip", chips).forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));
      observe();
    }
    chips.addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      cat = c.dataset.cat;
      const url = new URL(location);
      cat === "todos" ? url.searchParams.delete("cat") : url.searchParams.set("cat", cat);
      history.replaceState(null, "", url);
      render();
    });
    busca.addEventListener("input", render);
    render();
    redesenhar.push(render);
  }

  /* Página de detalhe do produto */
  const det = $("#product-detail");
  if (det && window.PRODUTOS) {
    const id = new URLSearchParams(location.search).get("id");
    const p = PRODUTOS.find((x) => x.id === id) || PRODUTOS[0];
    document.title = `${p.nome} | Drymaster Drywall`;
    $("#crumb-name").textContent = p.nome;
    const specs = p.specs
      ? `<table class="specs"><tbody>${p.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>`
      : "";
    det.innerHTML = `
      <div class="detail-media"><img src="${p.img}" alt="${esc(p.nome)}"></div>
      <div>
        <span class="eyebrow">${esc(CATEGORIAS[p.categoria])}</span>
        <h1>${esc(p.nome)}</h1>
        <p class="lead">${esc(p.descricao)}</p>
        <div id="detail-price">${precoHTML(p, "detail-price")}</div>
        ${specs}
        <ul class="checks">
          <li>${icon("check")} Pronta entrega em Foz do Iguaçu e Toledo</li>
          <li>${icon("check")} Revenda oficial das principais marcas</li>
          <li>${icon("check")} Ajuda técnica para calcular a quantidade certa</li>
        </ul>
        <div class="quote-box">
          <h3>Solicite seu orçamento</h3>
          <p>Temos condições especiais para grandes volumes e construtoras.</p>
          <button class="btn btn-primary" data-wa data-msg="${esc(`Olá! Gostaria de um orçamento de: ${p.nome}.`)}">${icon("wa")} Conversar no WhatsApp</button>
        </div>
      </div>`;
    const rel = PRODUTOS.filter((x) => x.categoria === p.categoria && x.id !== p.id)
      .concat(PRODUTOS.filter((x) => x.categoria !== p.categoria && x.id !== p.id)).slice(0, 4);
    const desenharRel = () => { $("#related-grid").innerHTML = rel.map(cardProduto).join(""); observe(); };
    desenharRel();
    redesenhar.push(() => { $("#detail-price").innerHTML = precoHTML(p, "detail-price"); desenharRel(); });
  }

  /* Ofertas (home mostra só as primeiras; a página de ofertas mostra todas) */
  const ofertas = $("#offers");
  if (ofertas && window.PRODUTOS) {
    const desenharOfertas = () => {
    const lista = PRODUTOS.filter(emOferta);
    const limite = Number(ofertas.dataset.limit) || lista.length;
    ofertas.innerHTML = lista.slice(0, limite).map((p) => {
      const x = PRECOS[p.id];
      const msg = temPreco(x.preco)
        ? `Olá! Vi a oferta de ${p.nome} por ${brl(x.preco)} no site e gostaria de comprar.`
        : `Olá! Vi a oferta de ${p.nome} no site e gostaria de saber o preço.`;
      return `
      <article class="offer reveal">
        <a class="offer-img" href="produto.html?id=${p.id}"><span class="tag green">Oferta</span><img src="${p.img}" alt="${esc(p.nome)}" loading="lazy"></a>
        <h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3>
        ${precoHTML(p, "price") || `<p class="price">Consulte o preço</p>`}
        <button class="btn btn-dark btn-sm btn-block" data-wa data-msg="${esc(msg)}">Eu quero</button>
      </article>`;
    }).join("");
    const vazio = $("#offers-empty");
    if (vazio) {
      vazio.hidden = lista.length > 0 || precosEstado === "carregando";
      vazio.textContent = precosEstado === "erro"
        ? "Não foi possível carregar as ofertas agora. Fale com a gente pelo WhatsApp ou tente de novo em instantes."
        : "Nenhuma oferta no momento. Fale com a gente pelo WhatsApp e consulte as condições especiais.";
    }
    const secao = ofertas.closest("section");
    if (ofertas.dataset.limit && secao) secao.hidden = !lista.length;
    observe();
    };
    desenharOfertas();
    redesenhar.push(desenharOfertas);
  }

  /* Busca os preços atualizados */
  if (window.SITE && SITE.apiPrecos && redesenhar.length) {
    const ctrl = "AbortController" in window ? new AbortController() : null;
    const limite = setTimeout(() => ctrl && ctrl.abort(), 8000);
    fetch(SITE.apiPrecos, ctrl ? { signal: ctrl.signal } : {})
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((d) => {
        PRECOS = d.precos || {}; precosEstado = "ok";
        try { localStorage.setItem(CACHE_PRECOS, JSON.stringify({ precos: PRECOS, em: Date.now() })); } catch (_) {}
      })
      .catch(() => { if (precosEstado !== "ok") precosEstado = "erro"; })
      .finally(() => { clearTimeout(limite); redesenhar.forEach((f) => f()); });
  }

  /* Nossas obras */
  const obras = $("#obras-grid");
  if (obras && window.OBRAS && OBRAS.length) {
    obras.innerHTML = OBRAS.map((o) => `
      <article class="work reveal">
        <div class="work-img"><img src="${o.img}" alt="${esc(o.titulo)}" loading="lazy">${o.tipo ? `<span class="tag">${esc(o.tipo)}</span>` : ""}</div>
        <div class="work-body">
          <h3>${esc(o.titulo)}</h3>
          <p class="work-city">${icon("pin")} ${esc(o.cidade)}</p>
          ${o.descricao ? `<p>${esc(o.descricao)}</p>` : ""}
          ${o.sistemas ? `<ul class="work-tags">${o.sistemas.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
        </div>
      </article>`).join("");
    $("#obras-section").hidden = false;
  }

  /* Formulário de contato → WhatsApp */
  const form = $("#contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const loja = SITE.lojas.find((l) => l.id === d.loja) || SITE.lojas[0];
      const texto =
        `Olá! Meu nome é ${d.nome}.\n` +
        `Assunto: ${d.assunto}\n` +
        (d.telefone ? `Telefone: ${d.telefone}\n` : "") +
        `\n${d.mensagem}`;
      window.open(waLink(loja.whatsapp, texto), "_blank", "noopener");
    });
  }

  /* Aberto agora / fechado (horário de Brasília) */
  const HORARIOS = { 1: [480, 1050], 2: [480, 1050], 3: [480, 1050], 4: [480, 1050], 5: [480, 1050], 6: [480, 720] };
  $$("[data-aberto]").forEach((el) => {
    let dia, min;
    try {
      const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hour12: false })
        .formatToParts(new Date()).map((x) => [x.type, x.value]));
      dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
      min = (Number(p.hour) % 24) * 60 + Number(p.minute);
    } catch (_) { return; }
    const h = HORARIOS[dia];
    const aberto = h && min >= h[0] && min < h[1];
    el.innerHTML = aberto ? `<i class="live"></i>&nbsp; Aberto agora` : `<i class="live off"></i>&nbsp; Fechado agora`;
  });

  /* Ano no rodapé */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* Animação ao aparecer na tela */
  var io;
  function observe() {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  }
  observe();
})();
