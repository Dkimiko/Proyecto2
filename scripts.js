document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-link]').forEach(boton => {
        boton.addEventListener('click', () => {
            window.location.href = boton.dataset.link;
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const modal  = document.getElementById("modalsobremi");
  const abrir  = document.getElementById("sobremi");
  const cerrar = modal.querySelector(".cerrar");

  abrir.addEventListener("click", () => {
    modal.classList.add("is-open");
  });

  cerrar.addEventListener("click", () => {
    modal.classList.remove("is-open");
  });
});
