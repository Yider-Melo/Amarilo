import express from 'express';
import sequelize, { ConexioBaseDatos } from './src/Config/BaseDatos.js';

const app = express();
const PORT = 3000;

ConexioBaseDatos()
  .then(() => sequelize.sync({ alter: true }))
  .then(() => {
    console.log('Tablas sincronizadas');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto: ${PORT}`);
    });
  })
  .catch(error => {
    console.error('Error arrancando la aplicación:', error);
  });

app.get('/', (req, res) => {
  res.send("Bienvenido al servidor");
});
