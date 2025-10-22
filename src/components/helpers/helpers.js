const URLUsuario = import.meta.env.VITE_API_USUARIOS;
const URLProductos = import.meta.env.VITE_API_PRODUCTOS;

export const login = async (usuario) => {
  try {
    const respuesta = await fetch(URLUsuario + "/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(usuario),
    });
    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.log("Error en login:", error);
    return false;
  }
};

export const crearUsuario = async (usuario) => {
  try {
    const listaUsuarios = await fetch(URLUsuario + "/usuarios");
    const usuarios = await listaUsuarios.json();
    if (usuarios.length === 0) {
      usuario.rol = "admin";
    } else {
      usuario.rol = "cliente";
    }
    const usuarioExiste = usuarios.find(
      (usuarioItem) =>
        usuarioItem.usuario === usuario.usuario ||
        usuarioItem.email === usuario.email
    );
    if (!usuarioExiste) {
      const respuesta = await fetch(URLUsuario + "/registro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(usuario),
      });
      const datos = await respuesta.json();
      return datos;
    } else {
      return null;
    }
  } catch (error) {
    console.log("Error en crearUsuario:", error);
    return false;
  }
};

export const obtenerProductos = async () => {
  try {
    const respuesta = await fetch(URLProductos + "/productos");
    const productos = await respuesta.json();
    return productos;
  } catch (error) {
    console.log("Error en obtenerProductos:", error);
    return false;
  }
};

export const crearProducto = async (producto) => {
  try {
    const respuesta = await fetch(URLProductos + "/productos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });
    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.log("Error en crearProducto:", error);
    return false;
  }
};

export const eliminarProducto = async (id) => {
  try {
    const respuesta = await fetch(`${URLProductos}/productos/${id}`, {
      method: "DELETE",
    });
    return respuesta;
  } catch (error) {
    console.log("Error en eliminarProducto:", error);
    return false;
  }
};

export const editarProducto = async (id, producto) => {
  try {
    const respuesta = await fetch(`${URLProductos}/productos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });
    return respuesta;
  } catch (error) {
    console.log("Error en editarProducto:", error);
    return false;
  }
};

export const obtenerProductoPorId = async (id) => {
  try {
    const respuesta = await fetch(`${URLProductos}/productos/${id}`);
    const producto = await respuesta.json();
    return producto;
  } catch (error) {
    console.log("Error en obtenerProductoPorId:", error);
    return false;
  }
};
