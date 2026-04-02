const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Board = require('../models/Board'); // 1. IMPORTA EL MODELO AQUÍ ARRIBA

// EL MIDDLEWARE 
const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: "Acceso denegado. Token requerido." });

    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded; // Aquí es donde se guarda el ID del usuario
        next();
    } catch (error) {
        res.status(403).json({ error: "Token no válido o expirado." });
    }
};

// LAS RUTAS REALES

// POST /api/tableros (PARA CREAR)
router.post('/', verificarToken, async (req, res) => {
  try {
    const { nombre } = req.body;

    // Guardamos el tablero usando el ID que viene en el Token (req.user.id)
    const nuevoTablero = await Board.create({
      nombre,
      userId: req.user.id 
    });

    res.status(201).json({ 
      mensaje: "Tablero creado con éxito", 
      tablero: nuevoTablero 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "No se pudo crear el tablero" });
  }
});

// GET /api/tableros (PARA LISTAR)
router.get('/', verificarToken, async (req, res) => {
  try {
    const tableros = await Board.findAll({ where: { userId: req.user.id } });
    res.json(tableros);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tableros" });
  }
});

module.exports = router;