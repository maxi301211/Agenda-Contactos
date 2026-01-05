//clases
export default class Contacto {
  #id;
  #nombre;
  #apellido;
  #telefono;
  #email;
  constructor(nombre, apellido, telefono, email) {
    this.#id = crypto.randomUUID();
    this.#nombre = nombre;
    this.#apellido = apellido;
    this.#telefono = telefono;
    this.#email = email;
  }
  get id() {
    return this.#id;
  }
  set id(newId) {
    this.#id = newId;
  }
  get nombre() {
    return this.#nombre;
  }
  set nombre(newNombre) {
    this.#nombre = newNombre;
  }
  get apellido() {
    return this.#apellido;
  }
  set apellido(newApellido) {
    this.#apellido = newApellido;
  }
  get telefono() {
    return this.#telefono;
  }
  set telefono(newTelefono) {
    this.#telefono = newTelefono;
  }
  get email() {
    return this.#email;
  }
  set email(newTelefono) {
    this.#email = newTelefono;
  }
}
