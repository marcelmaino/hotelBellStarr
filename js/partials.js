/* =====================================================
   Bell Sttar — Header & Footer partials (single source of truth)
   ===================================================== */

(() => {
  const PAGE = document.body.dataset.page || "";
  const NAV_LIGHT = document.body.dataset.navLight === "true";

  const links = [
    { href: "index.html", label: "Início", key: "home" },
    { href: "hoteis.html", label: "Hotéis", key: "hoteis" },
    { href: "acomodacoes.html", label: "Acomodações", key: "acomodacoes" },
    { href: "ofertas.html", label: "Ofertas", key: "ofertas" },
    { href: "contato.html", label: "Contato", key: "contato" },
  ];

  /* ---------- HEADER ---------- */
  const headerMount = document.querySelector("[data-mount-header]");
  if (headerMount) {
    headerMount.outerHTML = `
      <header class="site-nav ${NAV_LIGHT ? "is-light" : ""}">
        <div class="nav-inner">
          <a href="index.html" class="brand-mark" aria-label="Bell Sttar Hotéis">
            <img src="assets/logo_rede.png" alt="Bell Sttar Hotéis" class="h-10 w-auto" />
          </a>
          <nav class="nav-links" aria-label="Principal">
            ${links
              .map(
                (l) =>
                  `<a class="nav-link ${PAGE === l.key ? "is-active" : ""}" href="${l.href}">${l.label}</a>`
              )
              .join("")}
          </nav>
          <div class="flex items-center gap-3">
            <a href="index.html#reservas" class="btn btn-copper nav-cta" data-magnetic>
              <span>Reservar</span>
              <span class="arrow">${arrowSvg()}</span>
            </a>
            <button class="menu-toggle" data-menu-toggle aria-label="Abrir menu">
              ${menuSvg()}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-sheet" data-mobile-sheet aria-hidden="true">
        <div class="flex justify-between items-center mb-12">
          <a href="index.html" class="brand-mark" style="color:white;">
            <img src="assets/logo_rede.png" alt="Bell Sttar Hotéis" class="h-10 w-auto" />
          </a>
          <button class="menu-toggle" data-menu-close aria-label="Fechar menu" style="background:rgba(255,255,255,0.06); border-color:rgba(255,255,255,0.18); color:white;">
            ${closeSvg()}
          </button>
        </div>
        <nav class="flex-1 flex flex-col justify-center" aria-label="Mobile">
          ${links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
        </nav>
        <div class="mt-12 pt-8 border-t border-white/10 text-sm text-white/60 space-y-2">
          <p>Marau Perimetral · (54) 3342-5728</p>
          <p>Marau Centro · (54) 3342-1113</p>
          <p>(54) 99964-3112</p>
        </div>
      </div>
    `;
  }

  /* ---------- FOOTER ---------- */
  const footerMount = document.querySelector("[data-mount-footer]");
  if (footerMount) {
    footerMount.outerHTML = `
      <footer class="site-footer">
        <div class="footer-grid" data-footer-reveal>
          <div>
            <a href="index.html" class="brand-mark" style="color:var(--ivory); font-size:1.6rem;">
              <img src="assets/logo_rede.png" alt="Bell Sttar Hotéis" class="h-10 w-auto" />
            </a>
            <p class="mt-6 text-sm leading-relaxed" style="max-width: 36ch; color: rgba(251, 248, 243, 0.65);">
              Hospedagem com aconchego, qualidade e localização privilegiada no coração do Planalto Médio Gaúcho.
            </p>
            <div class="mt-6 flex gap-3">
              <a href="https://www.facebook.com/bellsttarhotel" target="_blank" rel="noopener" class="w-10 h-10 inline-flex items-center justify-center rounded-full border border-white/15 hover:border-white/40 transition" aria-label="Facebook">
                ${facebookSvg()}
              </a>
              <a href="#" class="w-10 h-10 inline-flex items-center justify-center rounded-full border border-white/15 hover:border-white/40 transition" aria-label="Instagram">
                ${instagramSvg()}
              </a>
              <a href="https://wa.me/5554999643112" target="_blank" rel="noopener" class="w-10 h-10 inline-flex items-center justify-center rounded-full border border-white/15 hover:border-white/40 transition" aria-label="WhatsApp">
                ${whatsappSvg()}
              </a>
            </div>
          </div>

          <div>
            <h5>Navegação</h5>
            <ul class="space-y-3 text-sm">
              ${links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
              <li><a href="privacidade.html">Privacidade</a></li>
              <li><a href="cookies.html">Cookies</a></li>
            </ul>
          </div>

          <div>
            <h5>Contato</h5>
            <ul class="space-y-3 text-sm">
              <li>Marau Perimetral<br/><a href="tel:+555433425728">(54) 3342-5728</a></li>
              <li>Marau Centro<br/><a href="tel:+555433421113">(54) 3342-1113</a></li>
              <li><a href="tel:+5554999643112">(54) 99964-3112</a></li>
              <li><a href="mailto:reservas@bellsttar.com.br">reservas@bellsttar.com.br</a></li>
            </ul>
          </div>

          <div>
            <h5>Newsletter</h5>
            <p class="text-sm mb-4" style="color: rgba(251, 248, 243, 0.65);">Promoções, novidades e dicas de viagem direto no seu e-mail.</p>
            <form class="newsletter" onsubmit="event.preventDefault(); this.querySelector('input').value=''; this.querySelector('button').textContent='Obrigado!'; setTimeout(()=>this.querySelector('button').textContent='Assinar', 2400);">
              <input type="email" required placeholder="Seu e-mail" aria-label="Seu e-mail" />
              <button type="submit">Assinar</button>
            </form>
            <div class="mt-6 text-xs" style="color: rgba(251, 248, 243, 0.45);">
              Rodovia RS 324, KM 06 — Marau · RS
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© <span data-year>2026</span> Rede Bell Sttar Conte Hotel · Todos os direitos reservados</p>
          <p>Hotelaria de aconchego em Marau · Planalto Médio Gaúcho</p>
        </div>
      </footer>

      <div class="cookie-banner" data-cookie role="dialog" aria-label="Aviso de cookies">
        <p>
          Este site usa cookies e funcionalidades de terceiros para melhorar sua experiência. Ao continuar você concorda com a nossa
          <a href="privacidade.html" style="color:var(--copper-soft); text-decoration: underline;">Política de Privacidade</a>.
        </p>
        <button class="btn btn-copper" data-cookie-accept>Aceitar e continuar</button>
      </div>
    `;
  }

  /* ---------- ICONS ---------- */
  function starSvg(light = false) {
    const c = light ? "#D8B894" : "#B8895A";
    return `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="${c}"/>
      <circle cx="16" cy="16" r="2" fill="${light ? "#1c1812" : "#1c1812"}"/>
    </svg>`;
  }
  function arrowSvg() {
    return `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h8M7 3l4 4-4 4"/></svg>`;
  }
  function menuSvg() {
    return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 5h12M3 13h12"/></svg>`;
  }
  function closeSvg() {
    return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4l10 10M14 4L4 14"/></svg>`;
  }
  function facebookSvg() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.7c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4v2.1H8v3h2.5V21h3z"/></svg>`;
  }
  function instagramSvg() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
  }
  function whatsappSvg() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12a8 8 0 0 1-12 6.9L4 20l1.1-3.9A8 8 0 1 1 20 12zM12 5.7a6.3 6.3 0 0 0-5.4 9.5l.2.3-.6 2.2 2.3-.6.3.2A6.3 6.3 0 1 0 12 5.7zm3.5 7.7c-.2-.1-1.1-.6-1.3-.6-.2-.1-.3-.1-.4.1l-.6.7c-.1.1-.2.1-.4 0a5.1 5.1 0 0 1-2.5-2.2c-.2-.3 0-.3.1-.5l.3-.4.2-.3v-.3l-.5-1.2c-.1-.3-.3-.3-.4-.3h-.4a.7.7 0 0 0-.5.3 2.2 2.2 0 0 0-.7 1.7c0 1 .7 1.9.8 2 .1.1 1.4 2.2 3.5 3 1.7.7 2 .6 2.4.5.4-.1 1.1-.5 1.3-1 .2-.4.2-.8.1-.9 0 0-.2-.1-.4-.2z"/></svg>`;
  }
})();
