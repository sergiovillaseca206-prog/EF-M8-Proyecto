const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');
const User = require('../models/User'); 

// Traemos la clave secreta del .env
const SECRET_KEY = process.env.SECRET_KEY || 'clave_secreta_provisional';


// HU-04: REGISTRO DE USUARIO

router.post('/register', async (req, res) => {
  try {
    // 1. Añadimos 'role' a la extracción del body
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email y password son requeridos" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // 2. Pasamos el 'role' al crear el usuario
    const newUser = await User.create({
      email,
      password: hashedPassword,
      role: role || 'user' // Si no viene nada, por defecto es user
    });

    res.status(201).json({ 
      mensaje: "Usuario creado con éxito", 
      id: newUser.id,
      role: newUser.role // Confirmación visual en Postman
    });
  } catch (error) {
    res.status(400).json({ 
      error: "Error al registrar: el email ya existe o datos inválidos" 
    });
  }
});


// HU-04: INICIO DE SESIÓN (LOGIN)

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Buscar al usuario por email
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // 2. Comparar la contraseña enviada con el hash guardado
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

  // 3. Generar el JSON Web Token (JWT)
    // ¡Añadimos user.role al payload!
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role }, 
      SECRET_KEY, 
      { expiresIn: '2h' }
    );

    // 4. Responder con el token
    res.json({ 
      mensaje: "Login exitoso", 
      token: token 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});

module.exports = router;