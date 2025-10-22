import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import {
  crearProducto,
  editarProducto,
  obtenerProductoPorId,
  obtenerProductos,
  eliminarProducto
} from "../../helpers/helpers";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";

const Dashboard = () => {
  const [productos, setProductos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("create"); // "create" | "edit"
  const [productoId, setProductoId] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm();

  // ✅ Cargar productos una sola vez al montar el componente
  const cargarProductos = async () => {
    const respuesta = await obtenerProductos();
    if (respuesta) {
      setProductos(respuesta);
    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudieron cargar los productos. Por favor, inténtelo de nuevo más tarde.",
      });
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const borrarProducto = (id) => {
    Swal.fire({
      title: "¿Estás seguro de eliminar este producto?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const respuesta = await eliminarProducto(id);
        if (respuesta) {
          Swal.fire({
            icon: "success",
            title: "Producto eliminado",
            text: "El producto ha sido eliminado exitosamente.",
          });
          cargarProductos(); // 🔄 Actualiza tabla
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "No se pudo eliminar el producto.",
          });
        }
      }
    });
  };

  // ✅ Mostrar modal (crear o editar)
  const handleShow = async (type, id = null) => {
    setModalType(type);
    setShowModal(true);

    if (type === "edit" && id) {
      setProductoId(id);
      const respuesta = await obtenerProductoPorId(id);
      if (respuesta) {
        setValue("nombreProducto", respuesta.nombreProducto);
        setValue("imagenProducto", respuesta.imagenProducto);
        setValue("categoriaProducto", respuesta.categoriaProducto);
        setValue("precioProducto", respuesta.precioProducto);
      }
    } else {
      // Si es creación, limpiar el formulario
      reset();
      setProductoId(null);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    reset();
  };

  // ✅ Crear o editar producto
  const onSubmit = async (producto) => {
    if (modalType === "create") {
      const respuesta = await crearProducto(producto);
      if (respuesta) {
        Swal.fire({
          icon: "success",
          title: "Producto creado",
          text: "El producto ha sido creado exitosamente.",
        });
        handleClose();
        cargarProductos(); // 🔄 Actualiza tabla
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo crear el producto.",
        });
      }
    } else {
      const respuesta = await editarProducto(productoId, producto);
      if (respuesta) {
        Swal.fire({
          icon: "success",
          title: "Producto editado",
          text: "El producto ha sido editado exitosamente.",
        });
        handleClose();
        cargarProductos(); // 🔄 Actualiza tabla
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo editar el producto.",
        });
      }
    }
  };

  return (
    <div className="dashboard-bg">
      <Container className="py-4">
        <Row className="mb-4">
          <Col>
            <h3 className="text-dark display-6">Gestión de Productos</h3>
          </Col>
          <Col className="text-end">
            <Button
              variant="warning"
              className="text-white fw-semibold"
              onClick={() => handleShow("create")}
            >
              <FaPlus className="me-2" /> Nuevo Producto
            </Button>
          </Col>
          <hr />
        </Row>

        {/* Tabla de productos */}
        <Table bordered hover responsive className="shadow-sm">
          <thead className="table-warning text-center">
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Imagen</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {productos.map((producto, index) => (
              <tr key={producto._id ?? index}>
                <td>{index + 1}</td>
                <td>{producto.nombreProducto || "Sin nombre"}</td>
                <td>{producto.imagenProducto || "Sin imagen"}</td>
                <td>{producto.categoriaProducto || "Sin categoría"}</td>
                <td>${producto.precioProducto ?? "0"}</td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => handleShow("edit", producto._id)}
                  >
                    <FaEdit />
                  </Button>
                  <Button variant="outline-danger" size="sm" onClick={() => borrarProducto(producto._id)}>
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>

      {/* Modal Crear/Editar */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {modalType === "create" ? "Agregar Producto" : "Editar Producto"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre del producto</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: Milanesa con papas"
                {...register("nombreProducto", {
                  required: "El nombre es obligatorio",
                  minLength: { value: 3, message: "Mínimo 3 caracteres" },
                  maxLength: { value: 100, message: "Máximo 100 caracteres" },
                })}
              />
              <Form.Text className="text-danger">
                {errors.nombreProducto?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Imagen</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: imagen1.jpg"
                {...register("imagenProducto", {
                  required: "La imagen es obligatoria",
                  pattern: {
                    value: /\.(jpg|jpeg|png|gif)$/i,
                    message: "Formato de imagen inválido",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.imagenProducto?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Categoría</Form.Label>
              <Form.Select
                {...register("categoriaProducto", {
                  required: "La categoría es obligatoria",
                })}
              >
                <option value="">Seleccionar categoría</option>
                <option>Entrada</option>
                <option>Plato Principal</option>
                <option>Postre</option>
                <option>Bebida</option>
              </Form.Select>
              <Form.Text className="text-danger">
                {errors.categoriaProducto?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Precio</Form.Label>
              <Form.Control
                type="number"
                placeholder="Ej: 2500"
                {...register("precioProducto", {
                  required: "El precio es obligatorio",
                  pattern: {
                    value: /^\d+(\.\d{1,2})?$/,
                    message: "Formato de precio inválido",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.precioProducto?.message}
              </Form.Text>
            </Form.Group>

            <Button
              variant="warning"
              className="w-100 text-white fw-semibold"
              type="submit"
            >
              {modalType === "create"
                ? "Guardar Producto"
                : "Guardar Cambios"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Dashboard;
