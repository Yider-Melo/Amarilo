import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Importar rutas
import usuarioRoutes from './src/Routes/UsuarioRoutes.js';
import propiedadRoutes from './src/Routes/propiedadRoutes.js';
import contratoRoutes from './src/Routes/contratoRoutes.js';
import solicitudArriendoRoutes from './src/Routes/SolicitudArriendoRoutes.js';
import documentoVerificacionRoutes from './src/Routes/DocumentoVerificacionRoutes.js';

import { ConexioBaseDatos } from './src/Config/BaseDatos.js';

dotenv.config();

const app = express();
const PORT = 5000;

// Conectar a la base de datos
ConexioBaseDatos();

// Middlewares (antes de las rutas)
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/propiedades', propiedadRoutes);
app.use('/api/contratos', contratoRoutes);
app.use('/api/solicitudes', solicitudArriendoRoutes);
app.use('/api/documentos', documentoVerificacionRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.send("Bienvenido al servidor");
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto: ${PORT}`);
});
