/* QORANTA · animations.js — aparición al desplazarse (fade in + slide up) y línea de tiempo */
(function () {
  const objetivos = document.querySelectorAll(".revelar, .linea-tiempo");
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducido || !("IntersectionObserver" in window)) {
    objetivos.forEach((el) => el.classList.add("es-visible"));
    return;
  }
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("es-visible"); observador.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  objetivos.forEach((el) => observador.observe(el));
})();
