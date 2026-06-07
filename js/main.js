(function () {
  const d = window.developer;

  const text = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  };

  const create = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };

  function renderMeta() {
    document.title = `${d.name} - ${d.title}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", d.ui.metaDescription);
  }

  function renderStaticCopy() {
    document.querySelectorAll("[data-copy]").forEach((node) => {
      const key = node.dataset.copy;
      node.textContent = d.ui[key] || "";
    });
    text("[data-brand]", d.name.split(" ").map((part) => part[0]).slice(0, 2).join(""));
  }

  function renderNavigation() {
    const nav = document.querySelector("[data-nav]");
    if (!nav) return;
    nav.innerHTML = "";
    d.navigation.forEach((item) => {
      const link = create("a", "", item.label);
      link.href = item.target;
      nav.append(link);
    });
  }

  function renderHero() {
    text("[data-hero-location]", `${d.location} / ${d.chapters[0].label}`);
    text("[data-hero-title]", d.title);
    text("[data-hero-tagline]", d.tagline);

    const name = document.querySelector("[data-hero-name]");
    if (name) {
      name.innerHTML = d.name
        .split(" ")
        .map((word) => `<span class="mask-line"><span>${word}</span></span>`)
        .join("");
    }

    const actions = document.querySelector("[data-hero-actions]");
    if (actions) {
      actions.innerHTML = "";
      const primary = create("a", "button primary magnetic", d.ui.heroPrimary);
      primary.href = "#about";
      const secondary = create("a", "button secondary magnetic", d.ui.heroSecondary);
      secondary.href = "#projects";
      actions.append(primary, secondary);
    }
  }

  function renderSections() {
    Object.entries(d.sections).forEach(([key, section]) => {
      text(`[data-section-kicker="${key}"]`, section.kicker);
      text(`[data-section-title="${key}"]`, section.title);
      text(`[data-section-note="${key}"]`, section.note || "");
    });
  }

  function renderAbout() {
    const target = document.querySelector("[data-about-story]");
    if (!target) return;
    target.innerHTML = "";
    d.aboutStory.forEach((paragraph, index) => {
      const card = create("article", "story-card reveal");
      const number = create("span", "", String(index + 1).padStart(2, "0"));
      const copy = create("p", "", paragraph);
      card.append(number, copy);
      target.append(card);
    });
  }

  function renderTimeline() {
    const target = document.querySelector("[data-timeline]");
    if (!target) return;
    target.innerHTML = "";
    d.journeyTimeline.forEach((item) => {
      const li = create("li", "timeline-item");
      const year = create("span", "timeline-year", item.year);
      const body = create("div", "timeline-body");
      body.append(create("h3", "", item.title), create("p", "", item.desc));
      li.append(year, body);
      target.append(li);
    });
  }

  function renderSkills() {
    const target = document.querySelector("[data-skills]");
    if (!target) return;
    target.innerHTML = "";
    d.skills.forEach((skill, index) => {
      const card = create("article", "skill-card motion-card");
      card.style.setProperty("--level", `${skill.level}%`);
      card.append(create("span", "skill-index", String(index + 1).padStart(2, "0")));
      card.append(create("h3", "", skill.name));
      card.append(create("strong", "", `${skill.level}%`));
      const rail = create("div", "skill-rail");
      rail.append(create("div", "skill-fill"));
      card.append(rail);
      target.append(card);
    });
  }

  function renderServices() {
    const target = document.querySelector("[data-services]");
    if (!target) return;
    target.innerHTML = "";
    d.services.forEach((service) => {
      const card = create("article", "service-card motion-card");
      const label = create("span", "service-tag", service.tag);
      const title = create("h3", "", service.title);
      const desc = create("p", "", service.description);
      card.append(label, title, desc);
      target.append(card);
    });
  }

  function renderProjects() {
    const target = document.querySelector("[data-projects]");
    if (!target) return;
    target.innerHTML = "";
    d.projects.forEach((project, index) => {
      const card = create("article", "project-card motion-card");
      const visual = create("div", `project-visual visual-${(index % 3) + 1}`);
      const content = create("div", "project-content");
      content.append(create("span", "", `${d.chapters[3].label} / ${String(index + 1).padStart(2, "0")}`));
      content.append(create("h3", "", project.name));
      content.append(create("p", "", project.description));
      const tech = create("div", "tech-list");
      project.tech.forEach((item) => tech.append(create("span", "", item)));
      const link = create("a", "button secondary magnetic", d.contact.github === project.github ? "GitHub" : project.name);
      link.href = project.github;
      link.target = "_blank";
      link.rel = "noreferrer";
      content.append(tech, link);
      card.append(visual, content);
      target.append(card);
    });
  }

  function renderContact() {
    const target = document.querySelector("[data-contact]");
    if (!target) return;
    target.innerHTML = "";

    const emailButton = create("button", "contact-link magnetic", d.ui.copyEmail);
    emailButton.type = "button";
    emailButton.dataset.email = d.contact.email;

    const email = create("a", "contact-link magnetic", d.contact.email);
    email.href = `mailto:${d.contact.email}`;
    const github = create("a", "contact-link magnetic", "GitHub");
    github.href = d.contact.github;
    github.target = "_blank";
    github.rel = "noreferrer";
    const whatsapp = create("a", "contact-link magnetic", "WhatsApp");
    whatsapp.href = `https://wa.me/${d.contact.whatsapp.replace(/\D/g, "")}`;
    whatsapp.target = "_blank";
    whatsapp.rel = "noreferrer";

    target.append(emailButton, email, github, whatsapp);
  }

  function renderFooter() {
    const footer = document.querySelector("[data-footer]");
    if (!footer) return;
    footer.innerHTML = "";
    footer.append(create("span", "", `${d.ui.footerPrefix} ${d.name}`));
    footer.append(create("span", "", d.ui.availability));
  }

  function initHeader() {
    const header = document.querySelector("[data-header]");
    const update = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initCursor() {
    const cursor = document.querySelector(".cursor");
    const trail = document.querySelector(".cursor-trail");
    if (!cursor || !trail || window.matchMedia("(pointer: coarse)").matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    window.addEventListener("pointermove", (event) => {
      x = event.clientX;
      y = event.clientY;
      cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    }, { passive: true });

    function loop() {
      tx += (x - tx) * 0.16;
      ty += (y - ty) * 0.16;
      trail.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();
  }

  function initMagnetic() {
    document.querySelectorAll(".magnetic").forEach((node) => {
      node.addEventListener("pointermove", (event) => {
        const rect = node.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        node.style.transform = `translate(${x * 0.16}px, ${y * 0.18}px)`;
      });
      node.addEventListener("pointerleave", () => {
        node.style.transform = "translate(0, 0)";
      });
    });
  }

  function initContactActions() {
    document.querySelector("[data-email]")?.addEventListener("click", async (event) => {
      const button = event.currentTarget;
      try {
        await navigator.clipboard.writeText(button.dataset.email);
        button.textContent = d.ui.emailCopied;
        setTimeout(() => {
          button.textContent = d.ui.copyEmail;
        }, 1400);
      } catch {
        button.textContent = button.dataset.email;
      }
    });
  }

  function init() {
    renderMeta();
    renderStaticCopy();
    renderNavigation();
    renderHero();
    renderSections();
    renderAbout();
    renderTimeline();
    renderServices();
    renderSkills();
    renderProjects();
    renderContact();
    renderFooter();

    window.PortfolioThree?.init();
    window.PortfolioScroll?.init();
    window.PortfolioAnimations?.init();
    initHeader();
    initCursor();
    initMagnetic();
    initContactActions();

    window.addEventListener("load", () => {
      const loader = document.querySelector("[data-loader]");
      if (window.gsap && loader) {
        gsap.to(loader, { autoAlpha: 0, duration: 0.75, ease: "power3.out", onComplete: () => loader.remove() });
      } else {
        loader?.remove();
      }
    });
  }

  window.addEventListener("DOMContentLoaded", init);
})();
