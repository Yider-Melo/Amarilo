import { DataTypes } from 'sequelize';
import sequelize from '../Config/BaseDatos.js';

export const Contrato = sequelize.define('contrato', {
  contrato_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  codigo_contrato: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true
  },
  estado: {
    type: DataTypes.STRING(10),
    defaultValue: 'Vigente',
    validate: {
      isIn: [['Vigente', 'Terminado', 'Cancelado']]
    }
  },
  fecha_inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  fecha_fin: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  terminos: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  firma_inquilino: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  firma_propietario: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'contrato',
  timestamps: false
});

