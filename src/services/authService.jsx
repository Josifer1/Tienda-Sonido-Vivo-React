import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

export async function login(datos) {
  const respuesta = await axios.post(
    `${API_URL}/login`,
    datos
  );

  return respuesta.data;
}