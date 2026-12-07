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

  /* Card de produto (usado na listagem e em relacionados) */
  function cardProduto(p) {
    return `
      <article class="product reveal">
        <a href="produto.html?id=${p.id}" class="product-img" aria-label="${esc(p.nome)}">
          <span class="tag">${esc(CATEGORIAS[p.categoria])}</span>
          <img src="${p.img}" alt="${esc(p.nome)}" loading="lazy">
        </a>
        <div class="product-body">
          <h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3>
          <p>${esc(p.resumo)}</p>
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
    $("#related-grid").innerHTML = rel.map(cardProduto).join("");
  }

  /* Ofertas (home mostra só as primeiras; a página de ofertas mostra todas) */
  const ofertas = $("#offers");
  if (ofertas && window.OFERTAS) {
    const limite = Number(ofertas.dataset.limit) || OFERTAS.length;
    ofertas.innerHTML = OFERTAS.slice(0, limite).map((o) => {
      const preco = o.preco
        ? `<p class="price has">${o.precoDe ? `<s>De ${esc(o.precoDe)}</s>` : ""}<b>${esc(o.preco)}</b>${o.unidade ? `<small>${esc(o.unidade)}</small>` : ""}</p>`
        : `<p class="price">Consulte o preço</p>`;
      const msg = o.preco
        ? `Olá! Vi a oferta de ${o.nome} por ${o.preco} no site e gostaria de comprar.`
        : `Olá! Vi a oferta de ${o.nome} no site e gostaria de saber o preço.`;
      return `
      <article class="offer reveal">
        <div class="offer-img">${o.tag ? `<span class="tag green">${esc(o.tag)}</span>` : ""}<img src="${o.img}" alt="${esc(o.nome)}" loading="lazy"></div>
        <h3>${esc(o.nome)}</h3>
        ${preco}
        <button class="btn btn-dark btn-sm btn-block" data-wa data-msg="${esc(msg)}">Eu quero</button>
      </article>`;
    }).join("");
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
