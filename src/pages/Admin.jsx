export function Admin() {
  return (
    <main className="contenedor">

      <h1>Panel de Administración</h1>

      <p>
        Acceso exclusivo para usuarios con rol ADMINISTRADOR.
      </p>

      <div className="admin-opciones">

        <button>
          Gestionar Usuarios
        </button>

        <button>
          Gestionar Productos
        </button>

        <button>
          Ver Inventario
        </button>

      </div>

    </main>
  );
}