/* =====================================================
   Bell Sttar — High-impact animations
   GSAP + ScrollTrigger choreography
   ===================================================== */

(() => {
  if (!window.gsap) return;

  const { gsap } = window;
  const ScrollTrigger = window.ScrollTrigger;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  gsap.defaults({ ease: "power3.out", duration: 1 });

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const { reduceMotion, isDesktop } = ctx.conditions;
      if (reduceMotion) {
        gsap.utils.toArray("[data-reveal]").forEach((el) => gsap.set(el, { opacity: 1 }));
        document.querySelectorAll("[data-split]").forEach((el) => (el.style.visibility = "visible"));
        return;
      }

      /* ---------- Hero entrance ---------- */
      const heroTL = gsap.timeline({ defaults: { ease: "power3.out" } });

      const heroEyebrow = document.querySelector("[data-hero-eyebrow]");
      const heroTitleChars = splitTextChars("[data-hero-title]");
      const heroSub = document.querySelector("[data-hero-sub]");
      const heroActions = document.querySelectorAll("[data-hero-actions] > *");
      const heroMedia = document.querySelector("[data-hero-img]");

      if (heroMedia) {
        gsap.set(heroMedia, { scale: 1.18 });
        heroTL.to(heroMedia, { scale: 1, duration: 2.4, ease: "expo.out" }, 0);
      }
      if (heroEyebrow) heroTL.from(heroEyebrow, { y: 28, opacity: 0, duration: 0.9 }, 0.2);
      if (heroTitleChars && heroTitleChars.length) {
        heroTL.from(
          heroTitleChars,
          { yPercent: 110, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.025 },
          0.35
        );
      }
      if (heroSub) heroTL.from(heroSub, { y: 24, opacity: 0, duration: 0.9 }, 0.9);
      if (heroActions.length) heroTL.from(heroActions, { y: 18, opacity: 0, stagger: 0.08 }, 1.05);

      /* ---------- Hero parallax ---------- */
      if (heroMedia && ScrollTrigger) {
        gsap.to(heroMedia, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      /* ---------- Section title splits ---------- */
      gsap.utils.toArray("[data-split]").forEach((el) => {
        const chars = splitTextChars(el);
        el.style.visibility = "visible";
        if (!chars) return;
        gsap.from(chars, {
          yPercent: 110,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.018,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      /* ---------- Generic reveal ---------- */
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        const dir = el.dataset.reveal || "up";
        const delay = parseFloat(el.dataset.delay || 0);
        const from = { opacity: 0 };
        if (dir === "up") from.y = 36;
        if (dir === "down") from.y = -36;
        if (dir === "left") from.x = -36;
        if (dir === "right") from.x = 36;
        if (dir === "scale") from.scale = 0.94;

        gsap.from(el, {
          ...from,
          duration: 1.1,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      /* ---------- Stagger groups ---------- */
      gsap.utils.toArray("[data-stagger]").forEach((group) => {
        const items = group.children;
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      /* ---------- Parallax images ---------- */
      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax) || 12;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("[data-parallax-wrap]") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      /* ---------- Marquee ---------- */
      gsap.utils.toArray(".marquee-track").forEach((track) => {
        const items = track.querySelectorAll(".marquee-item");
        if (!items.length) return;
        items.forEach((item) => track.appendChild(item.cloneNode(true)));
        const distance = track.scrollWidth / 2;
        gsap.to(track, {
          x: -distance,
          ease: "none",
          duration: 30,
          repeat: -1,
        });
      });

      /* ---------- Pin showcase (desktop only) ---------- */
      if (isDesktop) {
        gsap.utils.toArray("[data-pin-showcase]").forEach((section) => {
          const panels = section.querySelectorAll("[data-pin-panel]");
          if (panels.length < 2) return;

          panels.forEach((p, i) => {
            if (i > 0) gsap.set(p, { yPercent: 100, opacity: 0 });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => "+=" + window.innerHeight * panels.length,
              pin: true,
              scrub: 1,
            },
          });
          panels.forEach((p, i) => {
            if (i === 0) return;
            tl.to(panels[i - 1], { yPercent: -10, opacity: 0.4 }, i)
              .to(p, { yPercent: 0, opacity: 1 }, i);
          });
        });
      }

      /* ---------- Image zoom on scroll ---------- */
      gsap.utils.toArray("[data-zoom]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.15 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      /* ---------- Magnetic buttons ---------- */
      if (isDesktop) {
        document.querySelectorAll("[data-magnetic]").forEach((el) => {
          const strength = 18;
          el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(el, { x: x / strength * 2, y: y / strength * 2, duration: 0.4, ease: "power3.out" });
          });
          el.addEventListener("mouseleave", () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
          });
        });
      }

      /* ---------- Footer reveal ---------- */
      const footer = document.querySelector("[data-footer-reveal]");
      if (footer && isDesktop) {
        gsap.from(footer.children, {
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          scrollTrigger: { trigger: footer, start: "top 90%" },
        });
      }
    }
  );

  /* ---------- Helpers ---------- */
  function splitTextChars(target) {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return null;
    const text = el.textContent;
    el.textContent = "";
    el.style.visibility = "visible";
    const chars = [];
    text.split(/(\s+)/).forEach((word) => {
      if (/^\s+$/.test(word)) {
        el.appendChild(document.createTextNode(word));
        return;
      }
      const wordEl = document.createElement("span");
      wordEl.style.display = "inline-block";
      wordEl.style.overflow = "hidden";
      wordEl.style.verticalAlign = "top";
      [...word].forEach((c) => {
        const charEl = document.createElement("span");
        charEl.style.display = "inline-block";
        charEl.style.willChange = "transform";
        charEl.textContent = c;
        wordEl.appendChild(charEl);
        chars.push(charEl);
      });
      el.appendChild(wordEl);
    });
    return chars;
  }
})();
