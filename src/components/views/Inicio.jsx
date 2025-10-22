import { useEffect, useState } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { obtenerProductos } from "../helpers/helpers";
import Swal from "sweetalert2";

const Inicio = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    obtenerProductos().then((respuesta) => {
      if (respuesta) {
        setProductos(respuesta);
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudieron cargar los productos. Por favor, inténtelo de nuevo más tarde.",
        });
      }
    });
  }, []);

  return (
    <div className="inicio-bg">
      <Container className="py-5 text-center ">
        <Row className="justify-content-center align-items-center min-vh-75">
          <Col md={8}>
            <h1 className="display-4 fw-bold mb-3">Bienvenido</h1>
            <p className="lead mb-4">
              Disfrutá los mejores platos con ingredientes frescos y el sabor de
              casa.
            </p>
            <Button
              variant="warning"
              size="lg"
              className="text-white fw-semibold"
            >
              Ver Menú
            </Button>
          </Col>
        </Row>
      </Container>

      {/* Sección destacada */}
      <Container className="py-5">
        <h2 className="text-center mb-4 fw-bold text-dark">
          Platos Destacados
        </h2>
        <Row className="justify-content-center">
          {productos.map((producto) => (
            <Col md={4} className="mb-4" key={producto._id}>
              <Card className="shadow-sm border-0 h-100">
                <Card.Img
                  variant="top"
                  src={producto.imagenProducto}
                  alt={producto.nombreProducto}
                />
                <Card.Body>
                  <Card.Title className="fw-bold">
                    {producto.nombreProducto}
                  </Card.Title>
                  <Card.Text>
                    {producto.precioProducto
                      ? `$${producto.precioProducto}`
                      : "Precio no disponible"}
                  </Card.Text>
                  <Button variant="warning" className="text-white w-100">
                    Pedir ahora
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Inicio;
