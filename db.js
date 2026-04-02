const { Sequelize } = require('sequelize');
require('dotenv').config();

// Configuración de la conexión

const sequelize = new Sequelize(
  process.env.DB_NAME,      
  process.env.DB_USER,      
  process.env.DB_PASSWORD,  
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false, 
  }
);

// Probar la conexión
sequelize.authenticate()
  .then(() => console.log('✅ Conexión a la Base de Datos establecida.'))
  .catch(err => console.error('❌ No se pudo conectar a la BD:', err));

module.exports = sequelize;