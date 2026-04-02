const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.SECRET_KEY;

const verificarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  
  // El formato suele ser "Bearer TOKEN_AQUI"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Acceso denegado: Token no proporcionado' });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // Guardamos los datos del usuario en la petición
    next(); // ¡Adelante! Puedes pasar a la ruta
  } catch (error) {
    res.status(403).json({ error: 'Token inválido o expirado' });
  }
};

module.exports = verificarToken;