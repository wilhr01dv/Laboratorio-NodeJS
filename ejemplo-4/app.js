import express from 'express';

const app = express();

// Middleware obligatorio para leer JSON en req.body
app.use(express.json());

// req = request, res = response
app.get('/', (req, res) => {
  res.send('<h1>Hola Mundo</h1>');
});

const usuarios = [
  { id: 1, nombre: "Juan" },
  { id: 2, nombre: "Pedro" },
  { id: 3, nombre: "Maria" },
];

// GET USUARIOS
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// GET USUARIOS POR ID
app.get('/usuarios/:id', (req, res) => {
  const usuarioID = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === usuarioID);

  if (usuario) {
    res.json(usuario);
  } else {
    res.status(404).json({ mensaje: "Usuario no encontrado" });
  }
});

// POST crear un nuevo usuario
app.post('/usuarios', (req, res) => {
    console.log(req.body);
  const nuevoUsuario = {
    id: usuarios.length + 1,
    ...req.body
  };

  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// DELETE eliminar un usuario por ID
app.delete('/usuarios/:id', (req, res) => {
  const usuarioID = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === usuarioID);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  const [usuarioEliminado] = usuarios.splice(index, 1);
  res.json({ mensaje: "Usuario eliminado", usuario: usuarioEliminado });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
