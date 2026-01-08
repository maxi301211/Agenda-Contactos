//clases
export default class Contacto {
  #id;
  #nombre;
  #apellido;
  #telefono;
  #email;
  #imagen;
  #notas;
  constructor(nombre, apellido, telefono, email, imagen, notas) {
    this.#id = crypto.randomUUID();
    this.#nombre = nombre;
    this.#apellido = apellido;
    this.#telefono = telefono;
    this.#email = email;
    this.#imagen = imagen;
    this.#notas = notas;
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
  set email(newEmail) {
    this.#email = newEmail;
  }
  get imagen() {
    return this.#imagen;
  }
  set imagen(newImagen) {
    this.#imagen = newImagen;
  }
  get notas() {
    return this.#notas;
  }
  set notas(newNotas) {
    this.#notas = newNotas;
  }
  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      apellido: this.apellido,
      telefono: this.telefono,
      email: this.email,
      imagen: this.imagen,
      notas: this.notas,
    }
  }
}
