import Product from "../models/Product.js";

// Obtener todos los productos
export const getProductos = async (req, res) => {
  try {
    const productos = await Product.find();

    res.status(200).json(productos);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error al obtener los productos",
      error: error.message,
    });
  }
};

// Obtener producto por ID
export const getProductoPorId = async (req, res) => {
  try {
    const producto = await Product.findById(req.params.id);

    if (!producto) {
      return res.status(404).json({
        message: "Producto no encontrado",
      });
    }

    res.status(200).json(producto);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error al obtener el producto",
      error: error.message,
    });
  }
};

// Crear producto
export const crearProducto = async (req, res) => {
  try {
    const {
      productId,
      Nombre,
      Descripcion,
      Precio,
      Image,
      categoria,
      stock,
    } = req.body;

    // Validar campos obligatorios
    if (!productId || !Nombre || !Precio) {
      return res.status(400).json({
        message: "productId, Nombre y Precio son obligatorios",
      });
    }

    // Verificar si ya existe el productId
    const existeProducto = await Product.findOne({ productId });

    if (existeProducto) {
      return res.status(400).json({
        message: "Ya existe un producto con ese productId",
      });
    }

    const nuevoProducto = new Product({
      productId,
      Nombre,
      Descripcion,
      Precio,
      Image,
      categoria,
      stock,
    });

    await nuevoProducto.save();

    res.status(201).json({
      message: "Producto creado exitosamente",
      producto: nuevoProducto,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error al crear el producto",
      error: error.message,
    });
  }
};

// Actualizar producto
export const actualizarProducto = async (req, res) => {
  try {
    const productoActualizado = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!productoActualizado) {
      return res.status(404).json({
        message: "Producto no encontrado",
      });
    }

    res.status(200).json({
      message: "Producto actualizado correctamente",
      producto: productoActualizado,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error al actualizar el producto",
      error: error.message,
    });
  }
};

// Eliminar producto
export const eliminarProducto = async (req, res) => {
  try {
    const productoEliminado = await Product.findByIdAndDelete(req.params.id);

    if (!productoEliminado) {
      return res.status(404).json({
        message: "Producto no encontrado",
      });
    }

    res.status(200).json({
      message: "Producto eliminado exitosamente",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error al eliminar el producto",
      error: error.message,
    });
  }
};