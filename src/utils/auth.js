export function obtenerToken() {
  return localStorage.getItem("token");
}

export function obtenerRol() {
  return localStorage.getItem("rol");
}

export function obtenerNombre() {
  return localStorage.getItem("nombre");
}

export function estaAutenticado() {
  return !!localStorage.getItem("token");
}

export function cerrarSesion() {

  localStorage.removeItem("token");
  localStorage.removeItem("rol");
  localStorage.removeItem("nombre");
  localStorage.removeItem("correo");

}