const express = require("express");
const usuarios = require("./data");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.redirect("/usuarios");
});

app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

app.get("/usuarios/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();

  const usuario = usuarios.find(
    (usuarioActual) => usuarioActual.nombre.toLowerCase() === nombre
  );

  if (!usuario) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  res.json(usuario);
});

app.post("/usuarios", (req, res) => {
  const { nombre, edad, lugarProcedencia } = req.body;

  if (!nombre || !edad || !lugarProcedencia) {
    return res.status(400).json({
      mensaje: "Debes enviar nombre, edad y lugarProcedencia"
    });
  }

  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre,
    edad: Number(edad),
    lugarProcedencia
  };

  usuarios.push(nuevoUsuario);

  res.status(201).json(nuevoUsuario);
});

app.put("/usuarios/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
  const indiceUsuario = usuarios.findIndex(
    (usuarioActual) => usuarioActual.nombre.toLowerCase() === nombre
  );

  if (indiceUsuario === -1) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  const { nombre: nuevoNombre, edad, lugarProcedencia } = req.body;

  usuarios[indiceUsuario] = {
    ...usuarios[indiceUsuario],
    nombre: nuevoNombre || usuarios[indiceUsuario].nombre,
    edad: edad ? Number(edad) : usuarios[indiceUsuario].edad,
    lugarProcedencia:
      lugarProcedencia || usuarios[indiceUsuario].lugarProcedencia
  };

  res.json(usuarios[indiceUsuario]);
});

app.delete("/usuarios/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
  const usuarioEliminado = usuarios.find(
    (usuarioActual) => usuarioActual.nombre.toLowerCase() === nombre
  );

  if (!usuarioEliminado) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  const usuariosFiltrados = usuarios.filter(
    (usuarioActual) => usuarioActual.nombre.toLowerCase() !== nombre
  );

  usuarios.length = 0;
  usuarios.push(...usuariosFiltrados);

  res.json(usuarioEliminado);
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
