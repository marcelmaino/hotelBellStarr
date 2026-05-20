/* =====================================================
   Bell Sttar — Bootstrap
   - Lenis (smooth scroll) + GSAP integration
   - Components (nav, mobile sheet, accordion, cookie)
   - Reveal animations
   ===================================================== */

(() => {
  const PREFERS_REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lenis smooth scroll ---------- */
  let lenis;
  if (window.Lenis && !PREFERS_REDUCED) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const target = a.getAttribute("href");
        if (target.length > 1) {
          const el = document.querySelector(target);
          if (el) {
            e.preventDefault();
            lenis.scrollTo(el, { offset: -80, duration: 1.4 });
          }
        }
      });
    });

    window.bellLenis = lenis;
  }

  /* ---------- Header scroll state ---------- */
  const nav = document.querySelector(".site-nav");
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 32) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile sheet ---------- */
  const toggle = document.querySelector("[data-menu-toggle]");
  const sheet = document.querySelector("[data-mobile-sheet]");
  const sheetClose = document.querySelector("[data-menu-close]");
  if (toggle && sheet) {
    const openSheet = () => {
      sheet.classList.add("is-open");
      document.documentElement.style.overflow = "hidden";
      if (lenis) lenis.stop();
    };
    const closeSheet = () => {
      sheet.classList.remove("is-open");
      document.documentElement.style.overflow = "";
      if (lenis) lenis.start();
    };
    toggle.addEventListener("click", openSheet);
    sheetClose && sheetClose.addEventListener("click", closeSheet);
    sheet.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeSheet));
  }

  /* ---------- Accordion ---------- */
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    accordion.querySelectorAll(".accordion-item").forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      const content = item.querySelector(".accordion-content");
      if (!trigger || !content) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        accordion.querySelectorAll(".accordion-item.is-open").forEach((open) => {
          open.classList.remove("is-open");
          const c = open.querySelector(".accordion-content");
          if (c) c.style.maxHeight = "0px";
        });
        if (!isOpen) {
          item.classList.add("is-open");
          content.style.maxHeight = content.scrollHeight + "px";
        }
      });
    });
  });

  /* ---------- Cookie banner ---------- */
  const cookieBanner = document.querySelector("[data-cookie]");
  if (cookieBanner) {
    if (!localStorage.getItem("bellsttar:cookies")) {
      setTimeout(() => cookieBanner.classList.add("is-visible"), 1200);
    }
    cookieBanner.querySelectorAll("[data-cookie-accept]").forEach((b) =>
      b.addEventListener("click", () => {
        localStorage.setItem("bellsttar:cookies", "accepted");
        cookieBanner.classList.remove("is-visible");
      })
    );
  }

  /* ---------- Year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Counter (data-counter) ---------- */
  if (window.gsap && window.ScrollTrigger) {
    document.querySelectorAll("[data-counter]").forEach((el) => {
      const end = parseFloat(el.dataset.counter);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const obj = { v: 0 };
      window.gsap.to(obj, {
        v: end,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => {
          el.textContent = obj.v.toFixed(decimals);
        },
      });
    });
  }
})();
