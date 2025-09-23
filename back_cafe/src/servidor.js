import express from "express";
import cors from "cors";
import "dotenv/config";
import connection from "./config/db.js";
import router from "./routes/Products.js";
const app = express();

// Middlewares
app.use(express.json()); 
app.use(cors());

const PORT = process.env.PORT || 5000;

//rutas
app.use('/api/productos', router)

// Conectar a MongoDB
connection().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
}).catch((err) => {
  console.error("Error al iniciar el servidor:", err);
});
