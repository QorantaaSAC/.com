/* QORANTA · navigation.js — menú hamburguesa y cabecera */
(function () {
  const cabecera = document.getElementById("cabecera-principal");
  const boton = document.getElementById("boton-menu-movil");
  const menu = document.getElementById("menu-principal");
  if (!cabecera || !boton || !menu) return;

  const cerrar = () => { menu.classList.remove("menu-principal--abierto"); boton.setAttribute("aria-expanded", "false"); };
  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("menu-principal--abierto");
    boton.setAttribute("aria-expanded", String(abierto));
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", cerrar));   // cierra al elegir sección
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 900) cerrar(); });
  window.addEventListener("scroll", () => cabecera.classList.toggle("cabecera-principal--con-sombra", window.scrollY > 10), { passive: true });
})();
