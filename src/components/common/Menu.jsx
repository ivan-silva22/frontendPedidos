import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaUtensils } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Menu = ({ setUsuarioLogueado, usuarioLogueado }) => {
  const navegacion = useNavigate();

  const logout = () => {
    Swal.fire({
      title: "¿Estás seguro de cerrar sesión?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, cerrar sesión",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        sessionStorage.removeItem("usuario");
        setUsuarioLogueado(null);
        navegacion("/");
      }
    });
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm py-3">
      <Container fluid>
        <Navbar.Brand className="fw-bold d-flex align-items-center">
          <FaUtensils className="me-2 text-warning" />
          RESTOBAR
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-center">
            <NavLink end to="/" className="nav-link">
              Inicio
            </NavLink>
            <NavLink end to="/menu" className="nav-link">
              Menú
            </NavLink>
            {usuarioLogueado ? (
              <>
                {usuarioLogueado.rol === "admin" ? (
                  <>
                    <NavLink to="/admin/dashboard" className="nav-link">
                      Dashboard
                    </NavLink>
                    <Button
                      variant="outline-light"
                      size="sm"
                      className="ms-3"
                      onClick={logout}
                    >
                      Cerrar sesión
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline-light"
                    size="sm"
                    className="ms-3"
                    onClick={logout}
                  >
                    Cerrar sesión
                  </Button>
                )}
              </>
            ) : (
              <>
                <NavLink end to="/login" className="nav-link outline-light btn">
                  Iniciar sesión
                </NavLink>
                <NavLink
                  end
                  to="/registro"
                  className="nav-link outline-light btn"
                >
                  Registro
                </NavLink>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Menu;
