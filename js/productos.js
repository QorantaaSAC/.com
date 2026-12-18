/* QORANTA · productos.js — modal accesible de detalle de producto */
(function () {
  const modal = document.getElementById("modal-producto");
  if (!modal) return;
  const img = document.getElementById("modal-producto-imagen");
  const nombre = document.getElementById("modal-producto-nombre");
  const texto = document.getElementById("modal-producto-descripcion");
  const consultar = document.getElementById("modal-producto-whatsapp");
  let origen = null;
  img.addEventListener("error", () => respaldoImagen(img));

  function abrir(tarjeta, disparador) {
    origen = disparador;
    const d = tarjeta.dataset;
    nombre.textContent = d.nombre;
    texto.textContent = d.descripcion;
    img.hidden = false; img.src = d.imagen; img.alt = d.nombre;
    
    consultar.dataset.whatsappMensaje = d.mensaje;
    activarBotonesWhatsApp(modal);
    modal.showModal();
  }
  document.querySelectorAll(".tarjeta-producto").forEach((tarjeta) => {
    tarjeta.querySelectorAll("[data-abrir-detalle]").forEach((el) =>
      el.addEventListener("click", () => abrir(tarjeta, el)));
  });
  modal.querySelectorAll("[data-cerrar-modal]").forEach((el) => el.addEventListener("click", () => modal.close()));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });   // clic fuera
  modal.addEventListener("close", () => origen && origen.focus());

  // Enlace directo desde el inicio: productos.html#producto-habas abre ese detalle
  if (location.hash.startsWith("#producto-")) {
    const t = document.querySelector(location.hash);
    if (t) t.scrollIntoView();
  }
})();
