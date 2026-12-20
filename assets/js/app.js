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

  function founderCard(founder, index) {
    const photo = photoURL(founder.photo);
    const linkedin = external(founder.linkedin);
    const initials = String(index + 1).padStart(2, "0");
    return `<article class="founder-card"><div class="founder-avatar" aria-hidden="true">${photo ? `<img src="${escape(photo)}" alt="" loading="lazy">` : initials}</div><div><h4>${escape(founder.name)}</h4><p>${escape(founder.role)}</p>${founder.bio ? `<p class="founder-bio">${escape(founder.bio)}</p>` : ""}</div>${linkedin ? `<a class="founder-link" href="${escape(linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>` : ""}</article>`;
  }

  function renderFounders() {
    $("#founder-grid").innerHTML = data.founders.map(founderCard).join("");
  }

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
})();
