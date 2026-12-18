/* =========================================================
   QORANTA · main.js — configuración global y utilidades
   ========================================================= */
const QORANTA_CONFIG = {
  // Número oficial con código de país (Perú = 51), solo dígitos.
  // Se cambia aquí UNA sola vez y se actualizan todos los botones de WhatsApp.
  whatsappNumero: "51904949000",
  // ► Pega aquí los enlaces de las redes sociales (si queda vacío, el ícono no abre nada)
  redes: { facebook: "", instagram: "", tiktok: "", youtube: "" },
  mensajeGeneral: "Hola, quisiera recibir información sobre Qoranta."
};

/** Construye el enlace https://wa.me/NUMERO?text=MENSAJE_CODIFICADO */
function crearEnlaceWhatsApp(mensaje) {
  const base = "https://wa.me/" + QORANTA_CONFIG.whatsappNumero;
  return base + "?text=" + encodeURIComponent(mensaje || QORANTA_CONFIG.mensajeGeneral);
}

/** Asigna href y apertura en nueva pestaña a todo [data-whatsapp-mensaje] */
function activarBotonesWhatsApp(contexto = document) {
  if (!QORANTA_CONFIG.whatsappNumero) {
    console.warn("QORANTA: falta configurar whatsappNumero en js/main.js");
  }
  contexto.querySelectorAll("[data-whatsapp-mensaje]").forEach((boton) => {
    boton.href = crearEnlaceWhatsApp(boton.dataset.whatsappMensaje);
    boton.target = "_blank";
    boton.rel = "noopener noreferrer";
  });
}

/** Enlaza los íconos de redes sociales con QORANTA_CONFIG.redes */
function activarRedesSociales() {
  document.querySelectorAll("[data-red]").forEach((a) => {
    const url = QORANTA_CONFIG.redes[a.dataset.red];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
    else a.addEventListener("click", (e) => e.preventDefault());
  });
}

/** Fotos reales: cada <img> apunta a un .jpg. Si todavía no existe, usa la ilustración .svg del mismo nombre;
 *  si tampoco existe, se oculta y se ve el marco. Al subir la foto real, reemplaza automáticamente a la ilustración. */
function respaldoImagen(img) {
  if (/\.jpg$/i.test(img.getAttribute("src") || "")) img.src = img.getAttribute("src").replace(/\.jpg$/i, ".svg");
  else img.hidden = true;
}
function manejarImagenesFaltantes() {
  document.querySelectorAll(".marco-imagen img").forEach((img) => {
    img.addEventListener("error", () => respaldoImagen(img));
    if (img.complete && img.naturalWidth === 0) respaldoImagen(img);
  });
}

document.documentElement.classList.remove("sin-js");
document.addEventListener("DOMContentLoaded", () => {
  activarBotonesWhatsApp();
  activarRedesSociales();
  manejarImagenesFaltantes();
  document.querySelectorAll("[data-anio-actual]").forEach((el) => (el.textContent = new Date().getFullYear()));
});
