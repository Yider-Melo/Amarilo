import express from 'express';
import { ConexioBaseDatos } from './src/Config/BaseDatos.js';


const app = express();
const PORT = 3000;

ConexioBaseDatos();

app.get('/',(req,res)=>{
    res.send("Bienvenido al servidor")
});


app.listen(PORT,()=>{

    console.log(`servidor corriendo en el puerto:${PORT}`);


});