const { DataTypes } = require('sequelize'); // Importamos los tipos de datos
const sequelize = require('../db'); // <--- ESTA ES LA LÍNEA QUE FALTA (ajusta la ruta si tu archivo de conexión se llama distinto)

const User = sequelize.define('User', {
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false }, // <--- ¿Está escrito así?
    role: { type: DataTypes.STRING, defaultValue: 'user' }
});
module.exports = User;