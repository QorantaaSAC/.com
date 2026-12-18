/* QORANTA · interactions.js — mapa de contacto (alternar Mapa / Satélite) */
(function () {
  /* ----- Mapa: alternar Mapa / Satélite ----- */
  const mapa = document.getElementById("mapa-ubicacion");
  if (mapa) {
    document.querySelectorAll("[data-mapa-vista]").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("[data-mapa-vista]").forEach((x) => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      mapa.src = mapa.dataset.base + "&t=" + b.dataset.mapaVista;
    }));
  }
})();
