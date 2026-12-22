(() => {
  "use strict";

  const data = window.BINEXLAB;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const escape = (value = "") => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const external = value => {
    if (!value) return "";
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const photoURL = value => {
    if (!value) return "";
    try {
      const url = new URL(value, document.baseURI);
      return ["https:", "http:", "file:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const repeat = (markup, count) => markup.repeat(count);
  const safeTheme = theme => ["commerce", "workflow", "insight"].includes(theme) ? theme : "commerce";

  // Illustrative UI previews; replace with actual approved product screenshots later.
  function productVisual(product) {
    const theme = safeTheme(product.theme);
    const image = photoURL(product.image);
    if (image) return `<div class="product-visual product-photo theme-${theme}"><img src="${escape(image)}" alt="${escape(product.imageAlt || `${product.name} preview`)}" loading="lazy"></div>`;
    const previews = {
      commerce: `<div class="commerce-preview">${repeat("<div></div>", 6)}</div>`,
      workflow: `<div class="workflow-preview">${repeat(`<div>${repeat("<i></i>", 3)}</div>`, 3)}</div>`,
      insight: `<div class="insight-preview"><i></i><i></i><div>${repeat("<i></i>", 7)}</div></div>`
    };
    const previewTitles = { commerce: "Product catalog", workflow: "Team workspace", insight: "Analytics overview" };
    return `<div class="product-visual theme-${theme}" aria-hidden="true"><div class="product-mock"><div class="product-mock-header"><span class="product-mock-logo">${escape(product.initials)}</span><b>${escape(product.name)}</b><i>···</i></div><div class="product-mock-body"><div class="product-mock-sidebar">${repeat("<i></i>", 5)}</div><div class="product-mock-workspace"><b>${previewTitles[theme]}</b>${previews[theme]}</div></div></div></div>`;
  }

  function productAction(product, type) {
    const href = external(product[type]);
    const isWebsite = type === "website";
    const style = isWebsite ? "button-primary" : "button-outline";
    const label = isWebsite ? "Visit site" : "View demo";
    const arrow = isWebsite ? "↗" : "▷";
    const content = `${label} <span aria-hidden="true">${arrow}</span>`;
    return href
      ? `<a class="button ${style}" href="${escape(href)}" target="_blank" rel="noopener noreferrer" aria-label="${label}: ${escape(product.name)} (opens in a new tab)">${content}</a>`
      : `<button class="button ${style}" type="button" data-product="${escape(product.id)}" data-action="${type}" aria-label="${label}: ${escape(product.name)}">${content}</button>`;
  }

  function productCard(product) {
    return `<article class="product-card">${productVisual(product)}<div class="product-content"><div class="product-meta">${escape(product.category)}${product.sample ? '<span class="sample-label">Sample product</span>' : ""}</div><h3>${escape(product.name)}</h3><p>${escape(product.description)}</p><div class="product-actions">${productAction(product, "website")}${productAction(product, "demo")}</div></div></article>`;
  }

  function renderProducts() {
    $("#product-grid").innerHTML = data.products.map(productCard).join("");
  }

  function renderValues() {
    $("#value-grid").innerHTML = data.values.map(value => `<article class="value-card"><div class="value-icon" aria-hidden="true">${escape(value.icon)}</div><h3>${escape(value.title)}</h3><p>${escape(value.description)}</p></article>`).join("");
  }

  function founderPortrait(founder, className = "founder-portrait") {
    const photo = photoURL(founder.photo);
    return `<div class="${className}${photo ? "" : " founder-placeholder"}">${photo ? `<img src="${escape(photo)}" alt="Portrait of ${escape(founder.name)}" loading="lazy">` : '<span class="placeholder-person" aria-hidden="true"><i></i><i></i></span>'}</div>`;
  }

  function chips(items = []) {
    return items.length ? `<div class="profile-chips">${items.map(item => `<span>${escape(item)}</span>`).join("")}</div>` : "";
  }

  function founderCard(founder) {
    return `<article class="founder-card${founder.pending ? " founder-pending" : ""}">${founderPortrait(founder)}<div class="founder-card-body"><div class="founder-role">${escape(founder.role)}</div><h4>${escape(founder.name)}</h4><p class="founder-profession">${escape(founder.profession || "")}</p>${founder.department ? `<p class="founder-department">${escape(founder.department)}</p>` : ""}<p class="founder-bio">${escape(founder.bio || "")}</p>${founder.years ? `<p class="founder-years">${escape(founder.years)}</p>` : ""}<button type="button" class="founder-profile-button" data-founder="${escape(founder.id)}" aria-label="View profile of ${escape(founder.name)}" aria-haspopup="dialog">View profile <span aria-hidden="true">&#8599;</span></button></div></article>`;
  }

  function renderFounders() {
    $("#founder-grid").innerHTML = data.founders.map(founderCard).join("");
  }

  function profileList(title, items = []) {
    if (!items.length) return "";
    return `<section class="profile-section"><h3>${escape(title)}</h3><ul class="profile-list">${items.map(item => `<li>${escape(item)}</li>`).join("")}</ul></section>`;
  }

  function profileExperience(items = []) {
    if (!items.length) return "";
    return `<section class="profile-section"><h3>Professional experience</h3><div class="profile-timeline">${items.map(item => `<article class="profile-position"><div class="position-heading"><h4>${escape(item.title)}</h4><span>${escape(item.period)}</span></div><p class="position-company">${escape(item.company)}</p><p>${escape(item.description)}</p></article>`).join("")}</div></section>`;
  }

  function profileSocial(founder) {
    const links = [["LinkedIn", founder.linkedin], ["GitHub", founder.github]];
    const available = links.filter(([, url]) => external(url));
    return available.length ? `<div class="profile-social">${available.map(([label, url]) => `<a class="button button-outline" href="${escape(external(url))}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">&#8599;</span></a>`).join("")}</div>` : "";
  }

  function founderProfile(founder) {
    const profileHeader = `<div class="profile-header">${founderPortrait(founder, "profile-portrait")}<div class="profile-header-copy"><div class="founder-role">${escape(founder.role)} · BinexLab</div><h2 id="founder-dialog-title">${escape(founder.name)}</h2><p class="profile-profession">${escape(founder.profession || "")}</p>${founder.department ? `<p class="profile-department">Department: ${escape(founder.department)}</p>` : ""}${founder.years ? `<p class="founder-years">${escape(founder.years)}</p>` : ""}${profileSocial(founder)}</div></div>`;
    if (founder.pending) return `${profileHeader}<section class="profile-section"><h3>About</h3><p>${escape(founder.bio)}</p><p class="notice">This founder's detailed profile will be available once their information is provided.</p></section>`;
    return `${profileHeader}<section class="profile-section"><h3>Professional profile</h3><p>${escape(founder.summary || founder.bio || "")}</p>${chips(founder.specialties)}</section>${profileExperience(founder.experience)}${profileList("Career highlights", founder.highlights)}${profileList("Engineering focus", founder.focusAreas)}${founder.skills?.length ? `<section class="profile-section"><h3>Technical expertise</h3>${chips(founder.skills)}</section>` : ""}${profileList("Education", founder.education)}${profileList("Certifications & training", founder.certifications)}`;
  }

  // One accessible detail dialog is reused for all co-founders, including pending profiles.
  const founderDialog = $("#founder-dialog");
  let founderOpener = null;
  $("#founder-grid").addEventListener("click", event => {
    const button = event.target.closest("button[data-founder]");
    if (!button) return;
    const founder = data.founders.find(item => item.id === button.dataset.founder);
    if (!founder) return;
    founderOpener = button;
    $("#founder-dialog-body").innerHTML = founderProfile(founder);
    founderDialog.showModal();
    $("#founder-dialog-body").scrollTop = 0;
    $(".dialog-close", founderDialog).focus({ preventScroll: true });
  });
  $(".dialog-close", founderDialog).addEventListener("click", () => founderDialog.close());
  founderDialog.addEventListener("click", event => { if (event.target === founderDialog) founderDialog.close(); });
  founderDialog.addEventListener("close", () => { if (founderOpener) founderOpener.focus({ preventScroll: true }); founderOpener = null; });

  function renderContact() {
    const { email, location, social = [] } = data.company;
    const details = [];
    if (email) details.push(`<div class="contact-detail"><span class="contact-icon" aria-hidden="true">@</span><div><b>Email us</b><a href="mailto:${escape(email)}">${escape(email)}</a></div></div>`);
    if (location) details.push(`<div class="contact-detail"><span class="contact-icon" aria-hidden="true">◎</span><div><b>Location</b><p>${escape(location)}</p></div></div>`);
    social.forEach(item => {
      const url = external(item.url);
      if (url) details.push(`<div class="contact-detail"><span class="contact-icon" aria-hidden="true">↗</span><div><b>${escape(item.label)}</b><a href="${escape(url)}" target="_blank" rel="noopener noreferrer">Connect with BinexLab</a></div></div>`);
    });
    if (!details.length) details.push(`<div class="contact-detail"><span class="contact-icon" aria-hidden="true">↗</span><div><b>Start a conversation</b><p>Prepare an inquiry using the form.</p></div></div>`);
    $("#contact-details").innerHTML = details.join("");
    if (email) $("#contact-submit").innerHTML = 'Open email draft <span aria-hidden="true">↗</span>';
  }

  // Product links use a useful local preview until real destination URLs are supplied.
  const dialog = $("#product-dialog");
  let opener = null;
  $("#product-grid").addEventListener("click", event => {
    const button = event.target.closest("button[data-product]");
    if (!button) return;
    const product = data.products.find(item => item.id === button.dataset.product);
    if (!product) return;
    const isDemo = button.dataset.action === "demo";
    opener = button;
    $("#dialog-body").innerHTML = `<div class="eyebrow"><span class="section-line"></span>${isDemo ? "PRODUCT PREVIEW" : "PRODUCT INFORMATION"}</div><h2 id="dialog-title">${escape(product.name)}</h2><p>${escape(product.description)}</p>${isDemo ? productVisual(product) : ""}<ul>${(product.features || []).map(feature => `<li>${escape(feature)}</li>`).join("")}</ul><p>${isDemo ? "This is an illustrative preview, not a live demo. The demo link has not been configured yet." : "The product website URL has not been configured yet."}${product.sample ? " This entry is sample content." : ""}</p>`;
    dialog.showModal();
    $(".dialog-close", dialog).focus();
  });
  $(".dialog-close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { if (opener) opener.focus(); opener = null; });

  // Native form validation runs before this handler. No message is sent to a server.
  $("#contact-form").addEventListener("submit", async event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = `Name: ${fields.get("name")}\nEmail: ${fields.get("email")}\nTopic: ${fields.get("topic")}\n\n${fields.get("message")}`;
    const feedback = $("#form-feedback");
    if (data.company.email) {
      window.location.href = `mailto:${data.company.email}?subject=${encodeURIComponent(`BinexLab inquiry: ${fields.get("topic")}`)}&body=${encodeURIComponent(message)}`;
      feedback.textContent = "Your inquiry is ready in your email application. Review and send it there.";
      return;
    }
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(message);
      feedback.textContent = "Inquiry copied to your clipboard. No message has been sent because the contact email is not configured yet.";
    } catch {
      feedback.textContent = `No contact email is configured yet. Copy your prepared inquiry below:\n\n${message}`;
    }
  });

  // Mobile navigation: toggle, close on selection, outside click, Escape, and desktop resize.
  const toggle = $(".menu-toggle");
  const nav = $(".main-nav");
  const setMenu = open => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("click", event => { if (!event.target.closest(".header-inner")) setMenu(false); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); } });
  const desktop = window.matchMedia("(min-width: 701px)");
  desktop.addEventListener("change", event => { if (event.matches) setMenu(false); });

  // Highlight the visible section in the navigation.
  if ("IntersectionObserver" in window) {
    const navLinks = [...nav.querySelectorAll('a[href^="#"]:not(.button)')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-20% 0px -60% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
  }

  renderProducts();
  renderValues();
  renderFounders();
  renderContact();
  $("#year").textContent = new Date().getFullYear();

  // Keep both page scroll controls available and disable the current endpoint.
  const scrollTopButton = $("#scroll-to-top");
  const scrollBottomButton = $("#scroll-to-bottom");
  const scrollRoot = document.scrollingElement || document.documentElement;
  const endPosition = () => Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight);
  const updateScrollControls = () => {
    const position = scrollRoot.scrollTop;
    scrollTopButton.disabled = position <= 2;
    scrollBottomButton.disabled = position >= endPosition() - 2;
  };
  const scrollPage = top => window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  scrollTopButton.addEventListener("click", () => scrollPage(0));
  scrollBottomButton.addEventListener("click", () => scrollPage(endPosition()));
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  window.addEventListener("resize", updateScrollControls, { passive: true });
  window.addEventListener("load", updateScrollControls, { once: true });
  if ("ResizeObserver" in window) new ResizeObserver(updateScrollControls).observe(document.body);
  updateScrollControls();
})();
