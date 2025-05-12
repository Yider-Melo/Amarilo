import {Sequelize} from 'sequelize';
import 'dotenv/config'



const sequelize = new Sequelize (
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    dialect: 'postgres',
    }
);
export const ConexioBaseDatos = async() =>{
    try {
        await sequelize.authenticate();
        console.log('Conexion a base de datos exitosa');
    } catch (error) {
        console.error(`Error al conectar base de datos, ${error}`);
    }
}


export default sequelize;