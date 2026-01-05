import Contacto from "./classContacto.js";

//funciones
const crearContacto = () => {
  const modalCrearContacto = new bootstrap.Modal("#crearContacto");
  modalCrearContacto.show();
};

//variables
const btnCrearContacto = document.getElementById("btnCrearContacto");
const formularioCrearContacto = document.querySelector("form");

//manejadores de eventos
btnCrearContacto.addEventListener("click", crearContacto);
formularioCrearContacto.addEventListener("submit", (e) => {
  e.preventDefault();
  const newContacto = new Contacto('Maximo','Cajal', 1234567890, 'mcajal@email.com');
  console.log(newContacto)
});
