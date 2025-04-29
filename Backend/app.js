import express from 'express';



const app = express();

const PORT = 3000;


app.get('/',(req,res)=>{
    res.send("Bienvenido al servidor")
});



app.listen(PORT,()=>{

    console.log(`servidor corriendo en el puerto:${PORT}`);


});