import axios from "axios";

const API_URL = "http://localhost:8080/api/productos";

export async function obtenerProductos() {

  console.log("CONSULTANDO API SPRING");

  const respuesta = await axios.get(API_URL);

  return respuesta.data;
}

export async function obtenerProductoPorId(codigo) {

  console.log("CONSULTANDO PRODUCTO", codigo);

  const respuesta = await axios.get(
    `${API_URL}/${codigo}`
  );

  return respuesta.data;
}