const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const Board = require('./Board');

const List = sequelize.define('List', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  orden: { type: DataTypes.INTEGER, defaultValue: 0 }
});

// Relación: Un Tablero tiene muchas Listas
Board.hasMany(List, { foreignKey: 'boardId', onDelete: 'CASCADE' });
List.belongsTo(Board, { foreignKey: 'boardId' });

module.exports = List;