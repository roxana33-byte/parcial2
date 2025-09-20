const express = require('express');
const app = express();
const path = require('path');

// Configuración
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));
app.use(express.urlencoded({ extended: true }));

// Importar rutas
const habitacionRoutes = require('./src/routes/habitacion76.router');
app.use('/', habitacionRoutes);

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
