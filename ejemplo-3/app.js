// Importar con require
const express = require('express');

const app = express();

// req = request, res = response
app.get('/', (req, res) => {
  res.send('<h1>Mi primera app en express</h1>');
});


//Listar Cursos
app.get('/api/cursos', (req, res) => {
  res.send([{id: 1, nombre:" Curso de javaSript"}]);
});


// Iniciar el servidor
const PUERTO = 3000;

app.listen(PUERTO, () => {
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});
