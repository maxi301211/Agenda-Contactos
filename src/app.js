import Contacto from "./classContacto.js";

//funciones
const abrirModalContacto = () => {
  const modalCrearContacto = new bootstrap.Modal("#crearContacto");
  modalCrearContacto.show();
};

const crearContacto = () => {
  // TODO: traer los datos del formulario
  const nuevoContacto = new Contacto(
    inputNombre.value,
    inputApellido.value,
    inputTelefono.value,
    inputEmail.value,
    inputImagen.value,
    inputNotas.value
  );
  agenda.push(nuevoContacto);
  guardarEnElLocalStorage();
  limpiarFormulario();
  dibujarFilaContacto(nuevoContacto, agenda.length);
  Swal.fire({
    title: "Contacto creado con exito!",
    text: `El contacto de ${nuevoContacto.nombre} fue agregado con exito`,
    icon: "success",
  });
};

const limpiarFormulario = () => {
  formularioCrearContacto.reset();
};

const guardarEnElLocalStorage = () => {
  localStorage.setItem("agendaKey", JSON.stringify(agenda));
};

const cargaDatosContacto = () => {
  if (agenda.length !== 0) {
    agenda.map((contacto, index) => dibujarFilaContacto(contacto, index + 1));
  } // TODO: mostrar un mensaje al usuario, no hay datos para mostrar
};

const dibujarFilaContacto = (contacto, index) => {
  tablaContactos.innerHTML += `<tr>
              <th scope="row" id="indexTabla">${index}</th>
              <td>${contacto.nombre}</td>
              <td>${contacto.apellido}</td>
              <td>${contacto.telefono}</td>
              <td>${contacto.email}</td>
              <td>
                <button class="btn btn-warning">
                  <i class="bi bi-pen"></i>
                </button>
                <button class="btn btn-danger" onclick='borrarContacto("${contacto.id}")'>
                  <i class="bi bi-trash-fill"></i>
                </button>
                <button class="btn btn-info">
                  <i class="bi bi-eye-fill"></i>
                </button>
              </td>
            </tr>`;
};

const actualizarIndiceTabla = () => {
  const filas = tablaContactos.querySelectorAll("tr th");
  filas.forEach((celda, index) => (celda.textContent = index + 1));
};

window.borrarContacto = (id) => {
  Swal.fire({
    title: "Estas por elimnar un contacto",
    text: "Si lo eliminas, no se podrá revertir!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#56cc9d",
    cancelButtonColor: "#ff7851",
    confirmButtonText: "Borrar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
      const posicionContacto = agenda.findIndex(
        (contacto) => contacto.id === id
      );
      agenda.splice(posicionContacto, 1);
      guardarEnElLocalStorage();
      tablaContactos.removeChild(tablaContactos.children[posicionContacto]);
      Swal.fire({
        title: "Contacto elimniado con exito!",
        text: `El contacto de ${nuevoContacto.nombre} fue eliminado con exito`,
        icon: "success",
      });
      actualizarIndiceTabla();
    }
  });
};

//variables
const btnCrearContacto = document.getElementById("btnCrearContacto");
const formularioCrearContacto = document.querySelector("form");
const agenda = JSON.parse(localStorage.getItem("agendaKey")) || [];
const inputNombre = document.getElementById("nombre");
const inputApellido = document.getElementById("apellido");
const inputEmail = document.getElementById("email");
const inputTelefono = document.getElementById("telefono");
const inputImagen = document.getElementById("imagen");
const inputNotas = document.getElementById("notas");
const tablaContactos = document.getElementById("tablaContactos");

//manejadores de eventos
btnCrearContacto.addEventListener("click", abrirModalContacto);
formularioCrearContacto.addEventListener("submit", (e) => {
  e.preventDefault();
  crearContacto();
});

cargaDatosContacto();
