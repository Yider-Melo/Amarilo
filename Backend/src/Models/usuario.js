import {DataTypes} from 'sequelize';
import sequelize from '../Config/BaseDatos.js';

export const usuario = sequelize.define('usuario',{

    usuario_id: {
        type: DataType.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    tipo:{
        type: DataType.STRING(50),
        allowNull:false
    },
    nombre:{
        type: DataType.STRING(50),
        allowNull:false
    },
    apellido:{
        type: DataType.STRING(50),
        allowNull:false
    },
    email:{
        type: DataType.STRING(50),
        allowNull:false,
        unique:true,
        validate:{
            isEmail:true
        }
    },
    telefono:{
        type: DataType.STRING(20),
        allowNull:false
    },
    verificado:{
        type: DataType.BOOLEAN,
        defaultValue: true,
    }
},{
    tableName:'usuario',
    timestamps:true
}
);

