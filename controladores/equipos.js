const equipos = [
  { id: 1, nombre: "Real Madrid" },
  { id: 2, nombre: "Barcelona" },
  { id: 3, nombre: "Bayer" },
];

function leerEquipos(req, res) {
  console.log("peticion recibida en api/equipos");
  res.json({
    mensaje: "Lista de equipos de controlador",
    equipos: equipos,
  });
}

export { leerEquipos };
