const express = require('express');
require('dotenv').config({ path: __dirname + '/../.env' });
const cors = require('cors'); 

// Importar asociaciones (esto registra todos los modelos y sus relaciones)
require('./models/associations');

const sequelize = require('./database');
const routes    = require('./routes/index');
const { FORCE } = require('sequelize/lib/index-hints');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/', routes);

const PORT = process.env.PORT || 3000;

// Sincronizar tablas y luego levantar el servidor
sequelize.sync()
    .then(() => {
        console.log('✅ Tablas sincronizadas correctamente');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Error al sincronizar tablas:', err);
    });
