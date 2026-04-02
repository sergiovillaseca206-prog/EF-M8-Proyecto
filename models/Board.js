const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const User = require('./User'); // Importamos User para la relación

const Board = sequelize.define('Board', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

// ESTO ES CLAVE: Un usuario tiene muchos tableros
User.hasMany(Board, { foreignKey: 'userId' });
Board.belongsTo(User, { foreignKey: 'userId' });

module.exports = Board;