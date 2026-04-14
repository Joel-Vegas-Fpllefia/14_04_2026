console.log("Hello, World");

import express from "express";
import routerEquipos from "./rutas/equipos.js";
import cors from "cors";

const app = express();
app.use(cors());

//middleware para rutas
app.use("/api/equipos", routerEquipos);

// app contiene todos los metodos de express
// get tiene 2 paramatros ("/" y (req,res))
app.get("/", (req, res) => {
  res.send("API De la remontada");
  console.log("Peticion recibida");
});

app.get("/api/equipos", (req, res) => {
  console.log("Peticion recibida en api");
  res.json({
    message: "Lista de equipos",
    equipos: [],
  });
});

// () => arrow function
app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
