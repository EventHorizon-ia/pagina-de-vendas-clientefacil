(function () {
  "use strict";

  const config = window.CLIENTEFACIL_CONFIG || {};
  let toastTimer = null;

  /* -------------------------------------------------------------------------
     1. Utilitários
     ------------------------------------------------------------------------- */
  function isValidUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    return /^(https?:\/\/|mailto:|tel:)/i.test(trimmed) || trimmed.startsWith("/");
  }

  function showToast(message) {
    const toast = document.getElementById("config-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* -------------------------------------------------------------------------
     2. Aplicação de configurações (config.js)
     ------------------------------------------------------------------------- */
  function applyLinkGroup(selector, url, fallbackMessage) {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((node) => {
      if (isValidUrl(url)) {
        node.setAttribute("href", url.trim());
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer");
      } else {
        node.addEventListener("click", (event) => {
          event.preventDefault();
          showToast(fallbackMessage);
        });
      }
    });
  }

  function applyConfig() {
    // Checkout e Login
    applyLinkGroup(
      ".js-checkout-link",
      config.checkoutUrl,
      "Configure a URL real do checkout da Kiwify em config.js (campo checkoutUrl)."
    );
    applyLinkGroup(
      ".js-login-link",
      config.loginUrl,
      "Configure a URL real de login da plataforma em config.js (campo loginUrl)."
    );

    // Plano
    const plan = config.plan || {};
    const currencyEl = document.getElementById("plan-currency");
    const priceEl = document.getElementById("plan-price");
    const periodEl = document.getElementById("plan-period");
    const billingNoteEl = document.getElementById("plan-billing-note");

    if (currencyEl && plan.currency) currencyEl.textContent = plan.currency;
    if (priceEl && plan.price) priceEl.textContent = plan.price;
    if (periodEl && plan.period) periodEl.textContent = plan.period;
    if (billingNoteEl && plan.billingNote) billingNoteEl.textContent = plan.billingNote;

    // Contato e suporte no rodapé + FAQ
    const contact = config.contact || {};
    const contactList = document.getElementById("footer-contact-list");
    const faqSupport = document.getElementById("faq-support-answer");
    const contactItems = [];
    const whatsappLabel =
      contact.whatsappNumber && contact.whatsappNumber.trim()
        ? `WhatsApp: ${contact.whatsappNumber.trim()}`
        : "Atendimento via WhatsApp";

    if (contact.email && contact.email.trim()) {
      const email = contact.email.trim();
      contactItems.push(
        `<li><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></li>`
      );
    }

    if (isValidUrl(contact.whatsappUrl)) {
      contactItems.push(
        `<li><a href="${escapeHtml(contact.whatsappUrl.trim())}" target="_blank" rel="noopener noreferrer">${escapeHtml(whatsappLabel)}</a></li>`
      );
    }

    if (contact.hoursLabel && contact.hoursLabel.trim()) {
      contactItems.push(
        `<li class="footer-placeholder-item">${escapeHtml(contact.hoursLabel.trim())}</li>`
      );
    }

    if (contactList && contactItems.length > 0) {
      contactList.innerHTML = contactItems.join("");
    }

    if (faqSupport && (contact.email || isValidUrl(contact.whatsappUrl))) {
      const parts = [];
      if (contact.email && contact.email.trim()) {
        const email = contact.email.trim();
        parts.push(
          `pelo e-mail <a href="mailto:${escapeHtml(email)}" style="color: var(--brand-600); font-weight: 600;">${escapeHtml(email)}</a>`
        );
      }
      if (isValidUrl(contact.whatsappUrl)) {
        const numberText =
          contact.whatsappNumber && contact.whatsappNumber.trim()
            ? contact.whatsappNumber.trim()
            : "WhatsApp";
        parts.push(
          `pelo WhatsApp <a href="${escapeHtml(contact.whatsappUrl.trim())}" target="_blank" rel="noopener noreferrer" style="color: var(--brand-600); font-weight: 600;">${escapeHtml(numberText)}</a>`
        );
      }
      faqSupport.innerHTML = `Você pode entrar em contato ${parts.join(" ou ")}.`;
    }

    // Informações comerciais e copyright
    const business = config.business || {};
    const copyrightEl = document.getElementById("footer-copyright");
    const businessInfoEl = document.getElementById("footer-business-info");
    const year = new Date().getFullYear();

    if (copyrightEl) {
      const name = business.name || "ClienteFácil";
      copyrightEl.textContent = `© ${year} ${name}. Todos os direitos reservados.`;
    }

    if (businessInfoEl) {
      const parts = [];
      if (business.legalName && business.legalName.trim()) {
        parts.push(business.legalName.trim());
      }
      if (business.document && business.document.trim()) {
        parts.push(`CNPJ: ${business.document.trim()}`);
      }
      if (parts.length > 0) {
        businessInfoEl.textContent = parts.join(" · ");
        businessInfoEl.hidden = false;
      }
    }
  }

  /* -------------------------------------------------------------------------
     3. Header sticky & Menu mobile
     ------------------------------------------------------------------------- */
  function initHeader() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".mobile-menu-toggle");
    const menu = document.getElementById("mobile-menu");

    function updateScroll() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    if (!toggle || !menu) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu de navegação");
      menu.hidden = true;
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
      } else {
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Fechar menu de navegação");
        menu.hidden = false;
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* -------------------------------------------------------------------------
     4. Alternador de tela real no Hero
     ------------------------------------------------------------------------- */
  function initHeroPreviewSwitch() {
    const screenshots = config.screenshots || {};
    const img = document.getElementById("hero-preview-img");
    const zoomBtn = document.querySelector(".hero-mockup .js-zoom-trigger");
    const chips = document.querySelectorAll("[data-hero-screen]");

    if (!img || chips.length === 0) return;

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.getAttribute("data-hero-screen");
        const shot = screenshots[key];
        if (!shot || !shot.src) return;

        img.src = shot.src;
        img.alt = shot.alt || "Captura real do ClienteFácil";

        if (zoomBtn) {
          zoomBtn.setAttribute("data-zoom-src", shot.src);
          zoomBtn.setAttribute("data-zoom-caption", shot.label || "Captura real do ClienteFácil");
        }

        chips.forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  /* -------------------------------------------------------------------------
     5. Galeria de Demonstração do Produto (6 abas reais)
     ------------------------------------------------------------------------- */
  function renderDemoSlots() {
    const screenshots = config.screenshots || {};
    const slots = document.querySelectorAll(".demo-screen-slot[data-slot]");

    slots.forEach((slot) => {
      const key = slot.getAttribute("data-slot");
      const shot = screenshots[key];
      const tabDot = document.querySelector(`#tab-${key} .tab-dot`);

      if (shot && shot.src && shot.src.trim()) {
        if (tabDot) tabDot.classList.add("is-ready");
        slot.innerHTML = `
          <figure class="browser-mockup demo-real-frame">
            <div class="browser-bar">
              <div class="browser-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <div class="browser-address" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <span>ClienteFácil · ${escapeHtml(shot.label || key)}</span>
              </div>
              <button
                type="button"
                class="browser-zoom-btn js-zoom-trigger"
                data-zoom-src="${escapeHtml(shot.src)}"
                data-zoom-caption="${escapeHtml(shot.label || "Captura real do ClienteFácil")}"
                aria-label="Ampliar ${escapeHtml(shot.label || key)}"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <polyline points="9 21 3 21 3 15"></polyline>
                  <line x1="21" y1="3" x2="14" y2="10"></line>
                  <line x1="3" y1="21" x2="10" y2="14"></line>
                </svg>
                <span>Ampliar</span>
              </button>
            </div>
            <div class="browser-viewport">
              <img
                src="${escapeHtml(shot.src)}"
                alt="${escapeHtml(shot.alt || "Captura real do ClienteFácil")}"
                loading="lazy"
                decoding="async"
              />
            </div>
          </figure>
        `;
      } else {
        if (tabDot) tabDot.classList.remove("is-ready");
        slot.innerHTML = `
          <div class="demo-placeholder">
            <div class="icon-box icon-box-slate" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
            <h4>Captura real aguardando envio</h4>
            <p>
              Para manter a fidelidade ao sistema, nenhuma tela fictícia é exibida aqui. Adicione a captura real deste módulo em <code>assets/screenshots/</code> e informe o caminho em <code>config.js</code> (campo <code>screenshots.${escapeHtml(key)}.src</code>).
            </p>
          </div>
        `;
      }
    });
  }

  function initDemoTabs() {
    const tabs = Array.from(document.querySelectorAll(".demo-tab[role='tab']"));
    const panels = Array.from(document.querySelectorAll(".demo-panel[role='tabpanel']"));

    if (tabs.length === 0) return;

    function activateTab(tabKey, focusTab) {
      tabs.forEach((tab) => {
        const isMatch = tab.getAttribute("data-tab") === tabKey;
        tab.classList.toggle("is-active", isMatch);
        tab.setAttribute("aria-selected", String(isMatch));
        tab.setAttribute("tabindex", isMatch ? "0" : "-1");
        if (isMatch && focusTab) tab.focus();
      });

      panels.forEach((panel) => {
        const isMatch = panel.getAttribute("data-panel") === tabKey;
        panel.classList.toggle("is-active", isMatch);
        panel.hidden = !isMatch;
      });
    }

    tabs.forEach((tab, index) => {
      tab.setAttribute("tabindex", tab.classList.contains("is-active") ? "0" : "-1");

      tab.addEventListener("click", () => {
        activateTab(tab.getAttribute("data-tab"), false);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex].getAttribute("data-tab"), true);
        }
      });
    });

    // Links nos cards de funcionalidades que levam direto para a aba correspondente
    document.querySelectorAll(".js-demo-jump[data-demo-tab]").forEach((link) => {
      link.addEventListener("click", () => {
        const key = link.getAttribute("data-demo-tab");
        if (key) activateTab(key, false);
      });
    });
  }

  /* -------------------------------------------------------------------------
     6. Lightbox para ampliar capturas reais
     ------------------------------------------------------------------------- */
  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    let lastFocused = null;

    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    function openLightbox(src, caption) {
      if (!src) return;
      lastFocused = document.activeElement;
      lightboxImg.src = src;
      lightboxImg.alt = caption || "Captura real do ClienteFácil";
      lightboxCaption.textContent = caption || "Captura real do ClienteFácil";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = lightbox.querySelector(".lightbox-close");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      lightboxImg.src = "";
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".js-zoom-trigger");
      if (trigger) {
        const src = trigger.getAttribute("data-zoom-src");
        const caption = trigger.getAttribute("data-zoom-caption");
        openLightbox(src, caption);
        return;
      }

      if (event.target.closest("[data-close-lightbox]")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  /* -------------------------------------------------------------------------
     7. FAQ Accordion acessível
     ------------------------------------------------------------------------- */
  function initFaq() {
    const triggers = document.querySelectorAll(".faq-trigger");

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;

        const isExpanded = trigger.getAttribute("aria-expanded") === "true";

        // Fecha outros itens abertos para leitura mais limpa
        triggers.forEach((other) => {
          if (other !== trigger && other.getAttribute("aria-expanded") === "true") {
            other.setAttribute("aria-expanded", "false");
            const otherPanelId = other.getAttribute("aria-controls");
            const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
            if (otherPanel) otherPanel.hidden = true;
            const otherItem = other.closest(".faq-item");
            if (otherItem) otherItem.classList.remove("is-open");
          }
        });

        trigger.setAttribute("aria-expanded", String(!isExpanded));
        panel.hidden = isExpanded;
        if (item) item.classList.toggle("is-open", !isExpanded);
      });
    });
  }

  /* -------------------------------------------------------------------------
     8. Modal de Documentos Legais (Política de Privacidade e Termos de Uso)
     ------------------------------------------------------------------------- */
  function initLegalModal() {
    const modal = document.getElementById("legal-modal");
    const titleEl = document.getElementById("legal-modal-title");
    const bodyEl = document.getElementById("legal-modal-body");
    let lastFocused = null;

    if (!modal || !titleEl || !bodyEl) return;

    const docs = {
      privacidade: {
        title: "Política de Privacidade — ClienteFácil",
        templateId: "legal-tpl-privacidade"
      },
      termos: {
        title: "Termos de Uso — ClienteFácil",
        templateId: "legal-tpl-termos"
      }
    };

    function openLegal(docKey) {
      const doc = docs[docKey];
      if (!doc) return;
      const tpl = document.getElementById(doc.templateId);
      if (!tpl) return;

      lastFocused = document.activeElement;
      titleEl.textContent = doc.title;
      bodyEl.innerHTML = "";
      bodyEl.appendChild(tpl.content.cloneNode(true));
      modal.hidden = false;
      document.body.style.overflow = "hidden";

      const closeBtn = modal.querySelector(".lightbox-close");
      if (closeBtn) closeBtn.focus();
    }

    function closeLegal() {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-legal]");
      if (trigger) {
        openLegal(trigger.getAttribute("data-open-legal"));
        return;
      }

      if (event.target.closest("[data-close-legal]")) {
        closeLegal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeLegal();
      }
    });
  }

  /* -------------------------------------------------------------------------
     9. Animações sutis de entrada ao rolar
     ------------------------------------------------------------------------- */
  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (elements.length === 0) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* Inicialização */
  applyConfig();
  initHeader();
  initHeroPreviewSwitch();
  renderDemoSlots();
  initDemoTabs();
  initLightbox();
  initFaq();
  initLegalModal();
  initReveal();
})();
