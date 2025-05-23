import { DataTypes } from 'sequelize';
import sequelize from '../Config/BaseDatos.js';

 export const Usuario = sequelize.define('usuario', {
  usuario_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tipo: {
    type: DataTypes.STRING(20),
    allowNull: true,
    validate: {
      isIn: [['propietario','inquilino']]
    }
  },
  nombre: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  apellido: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
    password: {  
    type: DataTypes.STRING,
    allowNull: false
  },
  verificado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'usuario',
  timestamps: false
});