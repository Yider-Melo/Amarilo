import {DataTypes} from 'sequelize';
import sequelize, {Sequelize} from '../Config/BaseDatos.js';


export const propiedad = sequelize.define('propiedad',{
    propiedad_id:{
        type: DataTypes.STRING(50),
        primaryKey:true,
        autoIncrement: true
    },
    titulo:{
        type: DataTypes.STRING(50),
        allowNull:false
    },
    direccion:{
        type: DataTypes.STRING(50),
        allowNull:false
    },
    precio_mesual:{
        type: DataTypes.DECIMAL(10,2),
        allowNull:false,
    },
    disponibilidad:{
        type: DataTypes.ENUM('Disponible', 'No Disponible'),
        allowNull:false,
    },
    fecha:{
        type: DataTypes.DATEONLY,
    }
},
    {
        tableName:'propiedad',
        timestamps: true
    },
);