const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://Owner:qMfNluXwDIX8zhjy@ac-hsujcte-shard-00-00.oanfum5.mongodb.net:27017,ac-hsujcte-shard-00-01.oanfum5.mongodb.net:27017,ac-hsujcte-shard-00-02.oanfum5.mongodb.net:27017/?ssl=true&replicaSet=atlas-zzhqdn-shard-0&authSource=admin&appName=Cluster0");

mongoose.connection.once("open", () => {
  console.log("Conectado a MongoDB");
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
const UserSchema = new mongoose.Schema({
  usuario: String,
  contraseña: String,
  rol: String
});

const User = mongoose.model("User", UserSchema);

// Registrar usuario
app.post("/registro", async (req, res) => {
  const nuevoUsuario = new User(req.body);
  await nuevoUsuario.save();
  res.send("Usuario guardado");
});

// Login
app.post("/login", async (req, res) => {
  const Usuario = await User.findOne({
    usuario: req.body.usuario,
    contraseña: req.body.contraseña
  });

  if (usuario) {
    res.json({ mensaje: "Login correcto", rol: usuario.rol });
  } else {
    res.json({ mensaje: "Usuario o contraseña incorrectos" });
  }
});