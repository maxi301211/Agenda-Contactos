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
  console.log(nuevoContacto);
  agenda.push(nuevoContacto);
  console.log(agenda)
  guardarEnElLocalStorage()
  limpiarFormulario()
};

const limpiarFormulario = ()=>{
  formularioCrearContacto.reset()
}

const guardarEnElLocalStorage = ()=>{
  localStorage.setItem('agendaKey', JSON.stringify(agenda))
}

//variables
const btnCrearContacto = document.getElementById("btnCrearContacto");
const formularioCrearContacto = document.querySelector("form");
const agenda = JSON.parse(localStorage.getItem('agendaKey')) || [];
const inputNombre = document.getElementById("nombre"); 
const inputApellido = document.getElementById("apellido");
const inputEmail = document.getElementById("email");
const inputTelefono = document.getElementById("telefono");
const inputImagen = document.getElementById("imagen");
const inputNotas = document.getElementById("notas");

//manejadores de eventos
btnCrearContacto.addEventListener("click", abrirModalContacto);
formularioCrearContacto.addEventListener("submit", (e) => {
  e.preventDefault();
  crearContacto();
});
