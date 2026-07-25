import { Router } from "express";
import {
  getProductos,
  getProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../controllers/Product.js"; // 🔥 EL CAMBIO ESTÁ AQUÍ (Product.js)

const router = Router();

router.get("/productos", getProductos);
router.get("/productos/:id", getProductoPorId);
router.post("/productos", crearProducto);
router.put("/productos/:id", actualizarProducto);
router.delete("/productos/:id", eliminarProducto);

export default router;