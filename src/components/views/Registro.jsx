import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { FaUtensils } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { crearUsuario } from "../helpers/helpers";
import Swal from "sweetalert2";

const Registro = ({setUsuarioLogueado}) => {

    const { register, handleSubmit, formState: { errors } } = useForm();
    const navegacion = useNavigate();

    const onSubmit = (usuario) => {
        console.log(usuario);
        crearUsuario(usuario).then((respuesta) =>{
            if(respuesta){
                sessionStorage.setItem("usuario", JSON.stringify(respuesta));
                Swal.fire({
                    icon: 'success',
                    title: 'Registro exitoso',
                    text: 'El usuario ha sido registrado correctamente.'
                });
                setUsuarioLogueado(respuesta);
                if(respuesta.rol === "admin"){
                    navegacion("/admin/dashboard");
                }else{
                    navegacion("/");
                }
            }else if(respuesta === null){
                Swal.fire({
                    icon: 'warning',
                    title: 'Usuario existente',
                    text: 'El usuario o correo electrónico ya están registrados.'
                });
            }else{
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Hubo un error al registrar el usuario. Por favor, inténtelo de nuevo más tarde.'
                });
            }
        })
    }

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center min-vh-100"
    >
      <Card className="p-4 shadow login-card">
        <Card.Body>
          <div className="text-center mb-4">
            <FaUtensils className="login-icon mb-2 fs-1" />
            <h1 className="display-5">Registrarse</h1>
            <hr />
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group controlId="formNombre" className="mb-3">
              <Form.Label className="fw-semibold">
                Nombre y Apellido
              </Form.Label>
              <Form.Control
                name="nombre_apellido"
                type="text"
                placeholder="Ingrese su nombre y apellido"
                {...register("nombre_apellido", {
                    required: "El campo es obligatorio",
                    minLength: {
                        value: 3,
                        message: "Mínimo 3 caracteres"
                    },
                    maxLength: {
                        value: 100,
                        message: "Máximo 100 caracteres"
                    },
                })}
              />
                <Form.Text className="text-danger">
                  {errors.nombre_apellido?.message}
                </Form.Text>
            </Form.Group>

            <Form.Group controlId="formEmail" className="mb-3">
              <Form.Label className="fw-semibold">
                Correo Electrónico
              </Form.Label>
              <Form.Control
                name="email"
                type="text"
                placeholder="Ingrese su correo electrónico"
                {...register("email", {
                    required: "El campo es obligatorio",
                    pattern: {
                        value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                        message: "Formato de correo inválido"
                    }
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
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/,
                        message: "La contraseña debe tener entre 8 y 16 caracteres, incluyendo al menos una letra mayúscula, una letra minúscula, un número y un carácter especial."
                    }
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
              Registrarse
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Registro;
