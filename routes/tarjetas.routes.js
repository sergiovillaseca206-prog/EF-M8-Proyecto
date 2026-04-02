const express = require('express');
const router = express.Router({ mergeParams: true });

const verificarToken = require('../middleware/auth.middleware');

// Simulación
let tarjetas = [];

// CREAR TARJETA

router.post('/', verificarToken, (req, res) => {
  const { titulo, descripcion } = req.body;
  const { listaId } = req.params;

  const nuevaTarjeta = {
    id: Date.now(),
    titulo,
    descripcion,
    listaId
  };

  tarjetas.push(nuevaTarjeta);

  res.status(201).json(nuevaTarjeta);
});

// ACTUALIZAR TARJETA

router.put('/:id', verificarToken, (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion } = req.body;

  const tarjeta = tarjetas.find(t => t.id == id);

  if (!tarjeta) {
    return res.status(404).json({ error: 'Tarjeta no encontrada' });
  }

  tarjeta.titulo = titulo;
  tarjeta.descripcion = descripcion;

  res.json(tarjeta);
});

// ELIMINAR TARJETA

router.delete('/:id', verificarToken, (req, res) => {
  const { id } = req.params;

  tarjetas = tarjetas.filter(t => t.id != id);

  res.json({ mensaje: 'Tarjeta eliminada' });
});

module.exports = router;