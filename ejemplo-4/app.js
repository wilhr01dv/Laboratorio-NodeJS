import express from 'express';

const app = express();

// req = request, res = response
app.get('/', (req, res) => {
  res.send('<h1>Hola Mundo</h1>');
});


const usuarios =[
    {id:1, nombre:"Juan"},
    {id:2, nombre:"Pedro"},
    {id:3, nombre:"Maria"},
]
// GET USUARIOS
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// GET USUARIOS POR ID
app.get('/usuarios/:id', (req, res) => {
  const usuarioID = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === usuarioID);

    console.log(usuario);
    if(usuario){
        res.json(usuario);
    }else{
        res.status(404).json({mensaje: "Usuario no encontrado"});
    }
        res.json(usuario);

  
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});