import "dotenv/config";
import express from 'express';
import { conectarDB } from './db/db.js';
import userRoutes from "./routes/user.js";
import LoginRoutes from "./routes/login.js";
import recuperarRoutes from "./routes/recuperar.js";
import productRoutes from "./routes/productRoutes.js"; 

const app = express();

// Conexión a tu base de datos original
conectarDB();

// Middleware para entender JSON
app.use(express.json());

// --- TUS RUTAS ---
// Rutas de usuario
app.use("/usuario", userRoutes);

// Rutas de login
app.use("/login", LoginRoutes);

// Rutas de recuperar
app.use("/recuperar", recuperarRoutes);

// Ruta de productos (la que querías agregar)
app.use("/api", productRoutes);

// --- ARRANQUE DEL SERVIDOR ---
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto: ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});