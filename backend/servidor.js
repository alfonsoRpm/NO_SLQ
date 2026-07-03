const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const usuarioRoutes = require('./routes/usuarioRoutes');
const solicitudRoutes = require('./routes/solicitudRoutes');
const paisRoutes = require('./routes/paisRoutes');
const comunaRoutes = require('./routes/comunaRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://localhost:27017/AP_N3_C1', {
})
    .then(() => console.log('Conexión Exitosa!'))
    .catch((error) => console.error('No ha sido posible conectarse por el siguiente error:', error));

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/solicitudes', solicitudRoutes);
app.use('/api/paises', paisRoutes);
app.use('/api/comunas', comunaRoutes);

app.use(errorHandler);

app.listen(port, () => console.log(`Corriendo en el puerto ${port}`));
