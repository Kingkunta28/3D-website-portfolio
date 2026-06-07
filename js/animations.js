(function () {
  function init() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.set(".mask-line > span", { yPercent: 110 });
    gsap.set(".reveal", { autoAlpha: 0, y: 26 });

    gsap.timeline({ defaults: { ease: "power4.out" } })
      .to(".mask-line > span", { yPercent: 0, duration: 1.15, stagger: 0.08, delay: 0.18 })
      .to(".hero .reveal", { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1 }, "-=0.7")
      .from(".hero-actions .button", { autoAlpha: 0, y: 18, duration: 0.65, stagger: 0.08 }, "-=0.45");

    gsap.utils.toArray(".scene:not(.hero)").forEach((scene) => {
      gsap.fromTo(scene,
        { autoAlpha: 0.45, scale: 0.982, filter: "blur(12px)" },
        {
          autoAlpha: 1,
          scale: 1,
          filter: "blur(0px)",
          ease: "power2.out",
          scrollTrigger: { trigger: scene, start: "top 82%", end: "top 28%", scrub: 1 }
        }
      );
    });

    gsap.utils.toArray(".section-title").forEach((title) => {
      const words = title.textContent.trim().split(" ");
      title.innerHTML = words.map((word) => `<span class="word">${word}</span>`).join(" ");
      gsap.from(title.querySelectorAll(".word"), {
        y: 42,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.025,
        ease: "power3.out",
        scrollTrigger: { trigger: title, start: "top 78%" }
      });
    });

    gsap.utils.toArray(".reveal").forEach((item) => {
      if (item.closest(".hero")) return;
      gsap.to(item, {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: item, start: "top 84%" }
      });
    });

    gsap.utils.toArray(".story-card, .timeline-item").forEach((item) => {
      gsap.from(item, {
        autoAlpha: 0,
        y: 42,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: item, start: "top 86%" }
      });
    });

    gsap.utils.toArray(".skill-card").forEach((card) => {
      gsap.fromTo(card.querySelector(".skill-fill"),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 82%" }
        }
      );
    });

    gsap.utils.toArray(".card-grid, .project-track").forEach((group) => {
      const cards = group.querySelectorAll(".motion-card, .skill-card, .project-card");
      if (!cards.length) return;
      gsap.from(cards, {
        autoAlpha: 0,
        y: 52,
        duration: 0.95,
        ease: "power4.out",
        stagger: 0.14,
        scrollTrigger: {
          trigger: group,
          start: "top 84%"
        }
      });
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) {
      gsap.utils.toArray(".motion-card, .project-card, .skill-card").forEach((card) => {
        const state = { x: 0, y: 0, rotationX: 0, rotationY: 0 };
        let frameId = null;

        function clamp(value, min, max) {
          return Math.min(max, Math.max(min, value));
        }

        function updateCard() {
          gsap.set(card, {
            x: state.x,
            y: state.y,
            rotationX: state.rotationX,
            rotationY: state.rotationY,
            transformPerspective: 1400,
            transformOrigin: "center center"
          });
          frameId = requestAnimationFrame(updateCard);
        }

        card.addEventListener("pointerenter", () => {
          card.style.willChange = "transform, filter";
          if (!frameId) frameId = requestAnimationFrame(updateCard);
        });

        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          state.x = (px - 0.5) * 12;
          state.y = (py - 0.5) * 7;
          state.rotationY = clamp((px - 0.5) * 14, -12, 12);
          state.rotationX = clamp((0.5 - py) * 10, -8, 8);
        });

        card.addEventListener("pointerleave", () => {
          cancelAnimationFrame(frameId);
          frameId = null;
          gsap.to(state, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            duration: 0.9,
            ease: "power3.out",
            onUpdate: () => {
              gsap.set(card, {
                x: state.x,
                y: state.y,
                rotationX: state.rotationX,
                rotationY: state.rotationY,
                transformPerspective: 1400,
                transformOrigin: "center center"
              });
            }
          });
        });
      });
    }

    const track = document.querySelector("[data-projects]");
    if (track) {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 48),
        ease: "none",
        scrollTrigger: {
          trigger: ".projects",
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          scrub: 1,
          pin: ".project-pin",
          invalidateOnRefresh: true
        }
      });
    }

    const chapter = document.querySelector("[data-current-chapter]");
    if (chapter && window.developer?.chapters) {
      window.developer.chapters.forEach((item) => {
        const scene = document.querySelector(`[data-scene="${item.id}"]`);
        if (!scene) return;
        ScrollTrigger.create({
          trigger: scene,
          start: "top center",
          end: "bottom center",
          onEnter: () => { chapter.textContent = `${item.label} - ${item.line}`; },
          onEnterBack: () => { chapter.textContent = `${item.label} - ${item.line}`; }
        });
      });
      chapter.textContent = `${window.developer.chapters[0].label} - ${window.developer.chapters[0].line}`;
    }
  }

  window.PortfolioAnimations = { init };
})();
