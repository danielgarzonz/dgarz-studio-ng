import "dgarz-design/full/min";              // CSS de dgarz design
import { init } from "dgarz-design";        // JS de dgarz design: navbar, reveal, FAQ, segmented…
import "@fontsource-variable/space-grotesk"; // tipografía
import "./style.css";                        // capa de marca

const $$ = (s) => [...document.querySelectorAll(s)];

// Año del footer
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Enlace activo en la navbar (clase is-active de dgarz design)
$$(".dg-nav-link").forEach((a) => {
  const href = a.getAttribute("href");
  const active = href === "/" ? ["/", "/index.html"].includes(location.pathname) : location.pathname.startsWith(href);
  if (active) {
    a.classList.add("is-active");
    a.setAttribute("aria-current", "page");
  }
});

// Filtros de Trabajo (el dg-segmented ya marca el botón activo)
document.querySelector("[data-filter-group]")?.addEventListener("click", (e) => {
  const f = e.target.closest("button")?.dataset.filter;
  if (!f) return;
  $$("[data-cat]").forEach((card) => (card.hidden = f !== "all" && card.dataset.cat !== f));
});

// Copiar comando de instalación
$$("[data-copy]").forEach((b) =>
  b.addEventListener("click", async () => {
    await navigator.clipboard.writeText(b.dataset.copy);
    b.textContent = "Copiado";
    setTimeout(() => (b.textContent = "Copiar"), 1600);
  })
);

// Demo de dgarz design (Productos): el framework cambia data-radius del panel;
// aquí solo se marca el botón elegido y se cambia data-theme con el interruptor.
const demo = document.getElementById("dg-demo");
$$("[data-demo-radius]").forEach((b) =>
  b.addEventListener("click", () => {
    $$("[data-demo-radius]").forEach((x) => {
      x.classList.toggle("is-active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
  })
);
document.querySelector("[data-demo-theme]")?.addEventListener("change", (e) => {
  if (e.target.checked) demo.setAttribute("data-theme", "dark");
  else demo.removeAttribute("data-theme");
});

// Formulario de contacto → abre el correo con el mensaje preparado
const form = document.querySelector("[data-contact]");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const status = form.querySelector("[data-form-status]");
  if (!form.checkValidity()) {
    status.textContent = "Completa nombre, correo y mensaje.";
    form.reportValidity();
    return;
  }
  const d = new FormData(form);
  const servicios = d.getAll("servicio").join(", ") || "Sin especificar";
  const body = [
    `Nombre: ${d.get("nombre")}`,
    `Correo: ${d.get("email")}`,
    `Empresa: ${d.get("empresa") || "-"}`,
    `Servicios: ${servicios}`,
    `Presupuesto: ${d.get("presupuesto") || "-"}`,
    "",
    d.get("mensaje"),
  ].join("\n");
  location.href = `mailto:hola@dgarz.studio?subject=${encodeURIComponent("Proyecto: " + servicios)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Abriendo tu correo…";
});

init(); // conecta las piezas de dgarz design (se puede llamar varias veces)
