import { PersistenceManager } from "../domain/persistencemanager.js";

const btnResetSimulator = document.getElementById("btn-reset-simulator");

if (btnResetSimulator) {
  btnResetSimulator.addEventListener("click", () => {
    // eslint-disable-next-line no-alert
    const confirmar = window.confirm(
      "¿Seguro que querés reiniciar el simulador? Se perderán saldo, posiciones e historial.",
    );
    if (!confirmar) return;

    const persistenceManager = new PersistenceManager();
    persistenceManager.reset();

    // Limpiar datos legacy adicionales
    localStorage.removeItem("user");
    localStorage.removeItem("preRegName");

    window.location.reload();
  });
}

function appendAlert(message, type) {
  const alertPlaceholder = document.getElementById("alerts");
  const wrapper = document.createElement("div");
  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible pe-4" role="alert">`,
    `   <div>${message}</div>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    "</div>",
  ].join("");

  if (alertPlaceholder) {
    alertPlaceholder.append(wrapper);
  } else {
    console.log(type.toUpperCase() + ": " + message);
  }
}

// Exportar para uso en otros módulos
export { appendAlert };
