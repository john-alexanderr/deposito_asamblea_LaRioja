/* ============================================================
   DEPÓSITO GENERAL — Portal de acceso a inventarios
   ------------------------------------------------------------
   Para cambiar un enlace de Google Drive, editar únicamente el
   campo "enlace" del departamento correspondiente.
   ============================================================ */

const DEPARTAMENTOS = [
  {
    nombre: "Limpieza",
    icono: "🧹",
    descripcion: "Materiales, herramientas y elementos utilizados para las tareas de limpieza.",
    enlace: "https://docs.google.com/spreadsheets/d/1KLftgDba7ZNQD-PcCggjBaqq62HSC9w78L9Ajg3DFfI/edit",
    keywords: ["limpieza", "limpiar", "higiene", "trapeador", "escoba"]
  },
  {
    nombre: "Primeros Auxilios",
    icono: "🩹",
    descripcion: "Materiales y elementos relacionados con primeros auxilios.",
    enlace: "https://docs.google.com/spreadsheets/d/19K3isY8UB4tOsswpacKH9LoRxv0wiWS5C2rMs3TLPBI/edit",
    keywords: ["auxilios", "botiquin", "salud", "medicina", "urgencias"]
  },
  {
    nombre: "Vigilancia",
    icono: "🛡️",
    descripcion: "Elementos utilizados para vigilancia, seguridad y organización del estacionamiento.",
    enlace: "https://docs.google.com/spreadsheets/d/1xjiAXUFZ1DC49V81-Yq69_GjwpEf5nGa6Az0GmLHobA/edit",
    keywords: ["vigilancia", "seguridad", "estacionamiento", "guardia", "radio"]
  },
  {
    nombre: "Auditorio",
    icono: "🎤",
    descripcion: "Equipamiento y elementos utilizados en el auditorio.",
    enlace: "https://docs.google.com/spreadsheets/d/1gAMnj7C2g5ptXI-s5UL3PQ2IgxNLeYWI22OQ0jd3L0Q/edit",
    keywords: ["auditorio", "sonido", "microfono", "luces", "escenario", "equipo"]
  },
  {
    nombre: "Información y Servicio",
    icono: "ℹ️",
    descripcion: "Materiales y recursos utilizados para brindar información y asistencia.",
    enlace: "https://docs.google.com/spreadsheets/d/1N4GBtsgXiKyFglIwELKxOZnchOFEbREGZjGshSWVElo/edit",
    keywords: ["informacion", "atencion", "asistencia", "servicio", "consultas", "recepción"]
  },
  {
    nombre: "Acomodadores",
    icono: "👥",
    descripcion: "Elementos utilizados para organizar y orientar a las personas dentro del lugar.",
    enlace: "https://docs.google.com/spreadsheets/d/1Q7nSpTlRbCO1m1DTuqOl3zA0rzfuPj-HLaFaCFXbdco/edit",
    keywords: ["acomodadores", "orientacion", "personas", "asientos", "organizar"]
  },
  {
    nombre: "Bautismo",
    icono: "💧",
    descripcion: "Materiales y elementos utilizados para las actividades relacionadas con bautismo.",
    enlace: "https://docs.google.com/spreadsheets/d/1y1gMFYkZGujy2UL4-JryX3cB9gHuNS0HPzgFQH6yPfE/edit",
    keywords: ["bautismo", "bautismos", "bautizo", "agua", "ceremonia"]
  },
  {
    nombre: "Contabilidad",
    icono: "💰",
    descripcion: "Documentación, recursos y materiales relacionados con la administración y contabilidad.",
    enlace: "https://docs.google.com/spreadsheets/d/1HkEuuiwIDGIitLFdF6xiUonZAC-de3puK_8b8rgldlc/edit",
    keywords: ["contabilidad", "administracion", "dinero", "facturas", "documentacion", "caja"]
  },
  {
    nombre: "Instalaciones",
    icono: "🔧",
    descripcion: "Herramientas y materiales para el mantenimiento y arreglo de las instalaciones.",
    enlace: "https://docs.google.com/spreadsheets/d/1NNJmjbUEvVPEtu4rFzKV1Vr1AgxA2C2E8nUDhgxDC9U/edit",
    keywords: ["instalaciones", "mantenimiento", "herramientas", "arreglos", "reparacion", "electricidad"]
  }
];

/* ============ Renderizado de tarjetas ============ */

const grid = document.getElementById("cardsGrid");
const emptyState = document.getElementById("emptyState");
const buscador = document.getElementById("buscador");
const btnLimpiarInput = document.getElementById("limpiarBusqueda");
const btnLimpiarVacio = document.getElementById("btnLimpiar");

function crearTarjeta(dep, index, animar) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = dep.enlace;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute(
    "aria-label",
    `Abrir el inventario de ${dep.nombre} en Google Drive (se abre en una pestaña nueva)`
  );
  if (animar) {
    card.style.animationDelay = `${Math.min(index, 8) * 70}ms`;
  } else {
    card.style.animation = "none";
  }

  const icono = document.createElement("span");
  icono.className = "card-icon";
  icono.setAttribute("aria-hidden", "true");
  icono.textContent = dep.icono;

  const titulo = document.createElement("h3");
  titulo.className = "card-title";
  titulo.textContent = dep.nombre;

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = dep.descripcion;

  const cta = document.createElement("span");
  cta.className = "card-cta";
  cta.innerHTML = 'Ver inventario <span class="arrow" aria-hidden="true">→</span>';

  card.append(icono, titulo, desc, cta);
  return card;
}

function renderizar(lista, animar) {
  grid.innerHTML = "";
  lista.forEach((dep, i) => grid.appendChild(crearTarjeta(dep, i, animar)));
  grid.hidden = lista.length === 0;
  emptyState.hidden = lista.length > 0;
}

/* ============ Buscador en tiempo real ============ */

const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

function filtrar() {
  const consulta = normalizar(buscador.value);
  btnLimpiarInput.hidden = consulta === "";
  if (!consulta) {
    renderizar(DEPARTAMENTOS, false);
    return;
  }
  const resultados = DEPARTAMENTOS.filter((dep) =>
    normalizar([dep.nombre, dep.descripcion, dep.keywords.join(" ")].join(" ")).includes(consulta)
  );
  renderizar(resultados, false);
}

buscador.addEventListener("input", filtrar);
buscador.addEventListener("keydown", (e) => {
  if (e.key === "Escape") limpiarBusqueda();
});

function limpiarBusqueda() {
  buscador.value = "";
  filtrar();
  buscador.focus();
}

btnLimpiarInput.addEventListener("click", limpiarBusqueda);
btnLimpiarVacio.addEventListener("click", limpiarBusqueda);

/* ============ Carga inicial ============ */

renderizar(DEPARTAMENTOS, true);

/* ============ Menú móvil ============ */

const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

function setMenu(abierto) {
  mainNav.classList.toggle("open", abierto);
  navToggle.setAttribute("aria-expanded", String(abierto));
  navToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

navToggle.addEventListener("click", () => setMenu(!mainNav.classList.contains("open")));

mainNav.querySelectorAll(".nav-link").forEach((link) =>
  link.addEventListener("click", () => setMenu(false))
);

document.addEventListener("click", (e) => {
  if (mainNav.classList.contains("open") && !e.target.closest(".site-header")) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 767) setMenu(false);
});

/* ============ Sombra del encabezado al hacer scroll ============ */

const siteHeader = document.getElementById("siteHeader");

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });