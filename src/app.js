//clases
class Contacto {}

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
formularioCrearContacto.addEventListener('submit', (e)=>{
    e.preventDefault();
    console.log('hola');
    
})