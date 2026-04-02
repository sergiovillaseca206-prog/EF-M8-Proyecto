require('dotenv').config();
const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');

 // Importaciones de base de datos y rutas

const sequelize = require('./db');
const User = require('./models/User'); 
const Board = require('./models/Board'); // Asegúrate de importar todos tus modelos
const authRoutes = require('./routes/auth.routes');
const tableroRoutes = require('./routes/tableros.routes');

const app = express(); 

// CONFIGURACIÓN DE HANDLEBARS 

app.engine('hbs', engine({ 
    extname: '.hbs',
    defaultLayout: 'main' // Busca views/layouts/main.hbs
}));
app.set('view engine', 'hbs');
app.set('views', './views');

// MIDDLEWARES 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// RUTAS DE VISTAS (Handlebars)
app.get('/', (req, res) => {
    res.send('Servidor de KanbanPro Funcionando 🚀');
});

app.get('/login', (req, res) => {
    res.render('login'); // Renderiza views/login.hbs
});

app.get('/register', (req, res) => {
    res.render('register'); // Renderiza views/register.hbs
});

// --- RUTA DEL DASHBOARD ---
app.get('/dashboard', async (req, res) => {
    try {
        // Por ahora traemos todos los tableros para probar que la vista funciona
        const tableros = await Board.findAll({ raw: true }); 
        
        // Renderizamos la vista 'dashboard.hbs' y le pasamos los datos
        res.render('dashboard', { 
            tableros,
            nombreUsuario: "Usuario" // Luego esto lo sacaremos del Token
        });
    } catch (error) {
        console.error("Error al cargar tableros:", error);
        res.status(500).send("Error interno del servidor");
    }
});

// RUTAS DE API (JSON)

app.use('/api/auth', authRoutes); 
app.use('/api/tableros', tableroRoutes);

// SINCRONIZACIÓN Y ARRANQUE

sequelize.sync({ alter: true }) 
  .then(() => {
    console.log('✅ Tablas sincronizadas');
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Error al sincronizar la base de datos:', err);
  });