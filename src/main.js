import "dgarz-design/full/min";              // dgarz design CSS
import { init } from "dgarz-design";        // dgarz design JS: navbar, reveal, FAQ, segmented…
import "./style.css";                        // brand layer

const queryAll = (selector) => [...document.querySelectorAll(selector)];

// Footer year
queryAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Active navbar link (dgarz design's is-active class)
queryAll(".dg-nav-link").forEach((link) => {
  const href = link.getAttribute("href");
  const isActive = href === "/" ? ["/", "/index.html"].includes(location.pathname) : location.pathname.startsWith(href);
  if (isActive) {
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  }
});

// Menu hides while scrolling down and comes back when scrolling up
const siteNav = document.querySelector(".site-nav");
if (siteNav) {
  let lastY = window.scrollY;
  let ticking = false;
  const updateNav = () => {
    const y = window.scrollY;
    const menuOpen = siteNav.querySelector(".dg-navbar.is-open");
    const delta = y - lastY;
    siteNav.classList.toggle("is-scrolled", y > 160);
    if (y < 80 || menuOpen || delta < -4) siteNav.classList.remove("is-tucked");
    else if (delta > 4) siteNav.classList.add("is-tucked");
    if (Math.abs(delta) > 4) lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) requestAnimationFrame(updateNav);
    ticking = true;
  }, { passive: true });
  siteNav.addEventListener("focusin", () => siteNav.classList.remove("is-tucked"));

  // Mobile menu: tapping the blurred backdrop or pressing Escape closes it
  const toggle = siteNav.querySelector("[data-dg-navbar-toggle]");
  const closeMenu = () => {
    if (siteNav.querySelector(".dg-navbar.is-open")) toggle?.click();
  };
  siteNav.addEventListener("click", (event) => {
    if (event.target === siteNav) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

// Work filters (dg-segmented already marks the active button)
document.querySelector("[data-filter-group]")?.addEventListener("click", (event) => {
  const filter = event.target.closest("button")?.dataset.filter;
  if (!filter) return;
  queryAll("[data-category]").forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.category !== filter;
  });
});

// Copy install command
queryAll("[data-copy]").forEach((button) =>
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = "Copiado";
    setTimeout(() => (button.textContent = "Copiar"), 1600);
  })
);

// dgarz design live demo (Products): the framework sets the panel's data-radius;
// here we only mark the chosen button and toggle data-theme with the switch.
const demoPanel = document.getElementById("dg-demo");
const radiusButtons = queryAll("[data-demo-radius]");
radiusButtons.forEach((button) =>
  button.addEventListener("click", () => {
    radiusButtons.forEach((other) => {
      other.classList.toggle("is-active", other === button);
      other.setAttribute("aria-pressed", String(other === button));
    });
  })
);
document.querySelector("[data-demo-theme]")?.addEventListener("change", (event) => {
  if (event.target.checked) demoPanel.setAttribute("data-theme", "dark");
  else demoPanel.removeAttribute("data-theme");
});

// Contact form → opens the mail client with the message prefilled
const contactForm = document.querySelector("[data-contact]");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = contactForm.querySelector("[data-form-status]");
  if (!contactForm.checkValidity()) {
    status.textContent = "Completa nombre, correo y mensaje.";
    contactForm.reportValidity();
    return;
  }
  const data = new FormData(contactForm);
  const services = data.getAll("service").join(", ") || "Sin especificar";
  const body = [
    `Nombre: ${data.get("name")}`,
    `Correo: ${data.get("email")}`,
    `Empresa: ${data.get("company") || "-"}`,
    `Servicios: ${services}`,
    `Presupuesto: ${data.get("budget") || "-"}`,
    "",
    data.get("message"),
  ].join("\n");
  const subject = encodeURIComponent(`Proyecto: ${services}`);
  location.href = `mailto:contact@dgarzstudio.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  status.textContent = "Abriendo tu correo…";
});

// Scroll reveal. dgarz design's own reveal fires when the first pixel enters the screen, so the
// animation was over before you got there. This one waits until the element is 12% inside the
// screen. Children of [data-reveal-children] reveal one after another.
queryAll("[data-reveal-children]").forEach((group) => [...group.children].forEach((child) => child.classList.add("reveal")));
const revealed = queryAll(".reveal");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reducedMotion || !("IntersectionObserver" in window)) {
  revealed.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          const el = entry.target;
          el.style.transitionDelay = `${Math.min(index, 5) * 80}ms`;
          el.classList.add("is-visible");
          revealObserver.unobserve(el);
          setTimeout(() => (el.style.transitionDelay = ""), 1200);
        });
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  revealed.forEach((el) => revealObserver.observe(el));
}

init(); // wires up dgarz design components (safe to call more than once)
