const FOLIOS_VALIDOS = {
  "FOL-001": {
    folio: "FOL-001",
    nombre: "JUAN PÉREZ LÓPEZ",
    estatus: "ENTREGADO",
    fechaRegistro: "11/12/2026",
    servicio: "CONSULTA REGULAR",
    oficina: "CENTRO DE ATENCIÓN NORTE"
  },
  "31020020000202201015": {
    folio: "31020020000202201015",
    nombre: "EZEQUIEL PÉREZ VÁZQUEZ",
    estatus: "VERIFICADO",
    fechaRegistro: "19/03/2005",
    servicio: "CONSTANCIA DE SERVICIO",
    oficina: "TUXTLA CHICO, CHIAPAS"
  },
  "1234567890": {
    folio: "1234567890",
    nombre: "FABIAN PEREZ RICO",
    curp: "PERF881222HMCRCB00",
    estatus: "CONSTANCIA VALIDADA",
    fechadenacimiento: "19/03/2005",
    lugardenacimiento: "TLALNEPANTLA, ESTADO DE MÉXICO"
  }
};

const folioInput = document.getElementById("folioInput");
const buscarBtn = document.getElementById("buscarBtn");
const resultado = document.getElementById("resultado");
const modal = document.getElementById("modalDetalle");
const modalDatos = document.getElementById("modalDatos");
const cerrarModalBtn = document.getElementById("cerrarModalBtn");

function renderCampo(etiqueta, valor) {
  if (!valor) {
    return "";
  }
  return `
    <div class="modal-row">
      <dt>${etiqueta}</dt>
      <dd>${valor}</dd>
    </div>
  `;
}

function abrirModal(registro) {
  modalDatos.innerHTML = [
    renderCampo("Número de Folio", registro.folio),
    renderCampo("Titular / Cliente", registro.nombre),
    renderCampo("CURP", registro.curp),
    renderCampo("Estado actual", registro.estatus),
    renderCampo("Fecha de registro", registro.fechaRegistro),
    renderCampo("Fecha de nacimiento", registro.fechadenacimiento),
    renderCampo("Lugar de nacimiento", registro.lugardenacimiento),
    renderCampo("Tipo de servicio", registro.servicio),
    renderCampo("Oficina / Sede", registro.oficina)
  ].join("");

  modal.hidden = false;
}

function cerrarModal() {
  modal.hidden = true;
}

function consultarFolio() {
  const folio = folioInput.value.trim().toUpperCase();
  resultado.textContent = "";

  if (!folio) {
    resultado.textContent = "Por favor, escribe un folio antes de buscar.";
    return;
  }

  const registro = FOLIOS_VALIDOS[folio];

  if (registro) {
    abrirModal(registro);
  } else {
    resultado.textContent = `No se encontró información para el folio "${folio}".`;
  }
}

buscarBtn.addEventListener("click", consultarFolio);
folioInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    consultarFolio();
  }
});
cerrarModalBtn.addEventListener("click", cerrarModal);