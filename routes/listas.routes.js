const express = require('express');
const router = express.Router({ mergeParams: true });

const tarjetasRoutes = require('./tarjetas.routes');
router.use('/:listaId/tarjetas', tarjetasRoutes);

const verificarToken = require('../middleware/auth.middleware');

// Simulación
let listas = [];

// CREAR LISTA

router.post('/', verificarToken, (req, res) => {
  const { nombre } = req.body;
  const { tableroId } = req.params;

  const nuevaLista = {
    id: Date.now(),
    nombre,
    tableroId
  };

  listas.push(nuevaLista);

  res.status(201).json(nuevaLista);
});

// ACTUALIZAR LISTA

router.put('/:id', verificarToken, (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;

  const lista = listas.find(l => l.id == id);

  if (!lista) {
    return res.status(404).json({ error: 'Lista no encontrada' });
  }

  lista.nombre = nombre;

  res.json(lista);
});

// ELIMINAR LISTA

router.delete('/:id', verificarToken, (req, res) => {
  const { id } = req.params;

  listas = listas.filter(l => l.id != id);

  res.json({ mensaje: 'Lista eliminada' });
});

module.exports = router;