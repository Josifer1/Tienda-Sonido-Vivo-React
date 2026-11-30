import { Link, NavLink } from "react-router";
import { useCarrito } from "../hooks/useCarrito";
import { cerrarSesion } from "../utils/auth";

export function Header(){

    const rol = localStorage.getItem("rol");
    const nombre = localStorage.getItem("nombre");
    const{ totalItems } = useCarrito();

    return(
        <header className="header-index">
            <Link to="/">SONIDO VIVO</Link>
            <nav className="nav-menu">
                <ul>
                    <li><NavLink to="/" end>Inicio</NavLink></li>
                    <li><NavLink to="/productos">Productos</NavLink></li>
                    <li><NavLink to="/nosotros">Nosotros</NavLink></li>
                    <li><NavLink to="/blogs">Blogs</NavLink></li>
                    <li><NavLink to="/contacto">Contacto</NavLink></li>
                </ul>
            </nav>
           <div className="header-acciones">
              {nombre ? (<>
            <span className="usuario-logueado">
                Hola {nombre} ({rol})
            </span>
            {rol === "ADMINISTRADOR" && (
                <NavLink to="/admin">
                    Administración
                </NavLink>
            )}
            <button
                onClick={() => {
                    cerrarSesion();
                    window.location.href = "/login";
                }}
            >
                Cerrar sesión
            </button>
                </>
            ) : (
                <>
                    <NavLink to="/login">
                        Iniciar Sesión
                    </NavLink>

                    <NavLink to="/registro">
                        Registrarse
                    </NavLink>
                </>
            )}
            <NavLink
                to="/carrito"
                className="carrito-link"
            >
                Carrito ({totalItems})
            </NavLink>
            </div>
        </header>
    );
}