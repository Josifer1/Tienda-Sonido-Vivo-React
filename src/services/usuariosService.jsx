import axios from "axios";

const API_URL = "http://localhost:8080/api/usuarios";

export async function registrarUsuario(datos) {

  const respuesta = await axios.post(
    API_URL,
    datos
  );

  return respuesta.data;
}
