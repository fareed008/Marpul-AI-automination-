// Set to your Formspree endpoint, e.g. https://formspree.io/f/abcd1234. Empty means the form reports it is not connected.
const FORM_ENDPOINT = "";

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

// Mobile menu
const toggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

// Scroll reveal
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
}

// Contact form
const form = document.getElementById("leadForm");
if (form) {
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    status.className = "";
    if (!form.checkValidity()) {
      status.className = "err";
      status.textContent = "Please complete the required fields.";
      form.reportValidity();
      return;
    }
    if (!FORM_ENDPOINT) {
      status.className = "err";
      status.textContent = "The form is not connected yet. Please email us directly using the address on this page.";
      return;
    }
    status.textContent = "Sending…";
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (r.ok) {
        form.reset();
        status.className = "ok";
        status.textContent = "Thank you. Your enquiry has been received. We aim to reply within one business day.";
      } else {
        status.className = "err";
        status.textContent = "We could not send your enquiry. Please try again or email us directly.";
      }
    } catch (err) {
      status.className = "err";
      status.textContent = "Network error. Please try again or email us directly.";
    }
  });
}
