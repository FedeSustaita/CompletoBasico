import express from "express";
import cors from "cors";
import usuarios from "./usuarios.js";

const app = express();
app.use(express.json());

// Habilitar CORS
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hola Mundo");
});

app.get("/api/usuarios", (req, res) => {
  res.send(usuarios);
});
app.post('/api/crearUsuario',(req,res)=>{
  const nuevo = req.body;

  // GENERAR ID AUTOMÁTICO
  nuevo.id = usuarios.length + 1;

  usuarios.push(nuevo);

  res.json(nuevo);
})

app.listen(1000, () => {
  console.log("Servidor en el puerto 1000");
});
