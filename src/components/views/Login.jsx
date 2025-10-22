import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { FaUtensils } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { login } from "../helpers/helpers";
import Swal from "sweetalert2";

const Login = ({ setUsuarioLogueado }) => {
  const navegacion = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (usuario) => {
    console.log(usuario);
    login(usuario).then((respuesta) => {
      if (respuesta && respuesta.usuario) {
        sessionStorage.setItem("usuario", JSON.stringify(respuesta.usuario));
        Swal.fire({
          icon: "success",
          title: "Inicio de sesión exitoso",
        });
        setUsuarioLogueado(respuesta.usuario);

        if (respuesta.usuario.rol === "admin") {
          navegacion("/admin/dashboard");
        } else {
          navegacion("/");
        }
      } else if (respuesta === null || respuesta.error) {
        Swal.fire({
          icon: "warning",
          title: "Credenciales inválidas",
          text: "El usuario o la contraseña son incorrectos.",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Hubo un error al iniciar sesión. Por favor, inténtelo de nuevo más tarde.",
        });
      }
    });
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center min-vh-100"
    >
      <Card className="p-4 shadow login-card">
        <Card.Body>
          <div className="text-center mb-4">
            <FaUtensils className="login-icon mb-2 fs-1" />
            <h1 className="display-5">Inicia sesión</h1>
            <hr />
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group controlId="formUsuario" className="mb-3">
              <Form.Label className="fw-semibold">
                Usuario o Correo Electrónico
              </Form.Label>
              <Form.Control
                type="email"
                placeholder="Ingrese su correo"
                {...register("email", {
                  required: "El campo es obligatorio",
                  minLength: {
                    value: 3,
                    message: "Mínimo 3 caracteres",
                  },
                  maxLength: {
                    value: 100,
                    message: "Máximo 100 caracteres",
                  },
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Formato de correo inválido",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.email?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group controlId="formPassword" className="mb-4">
              <Form.Label className="fw-semibold">Contraseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="Ingrese su contraseña"
                {...register("password", {
                  required: "El campo es obligatorio",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message:
                      "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.password?.message}
              </Form.Text>
            </Form.Group>

            <Button
              variant="warning"
              type="submit"
              className="w-100 fw-semibold text-white"
            >
              Iniciar sesión
            </Button>
            <div className="text-center mt-3">
              <span className="text-muted">¿No tienes una cuenta?</span>{" "}
              <a href="/registro" className="fw-semibold">
                Regístrate
              </a>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
