import { DataTypes } from 'sequelize';
import sequelize from '../Config/BaseDatos.js';

export const DocumentoVerificacion = sequelize.define('documento_verificacion', {
  documento_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tipo_documento: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      isIn: [['Cédula', 'Pasaporte', 'Licencia', 'Recibo', 'Otro']]
    }
  },
  numero_documento: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  archivo: {
    type: DataTypes.BLOB,
    allowNull: true
  },
  estado: {
    type: DataTypes.STRING(20),
    defaultValue: 'Pendiente',
    validate: {
      isIn: [['Pendiente', 'Aprobado', 'Rechazado']]
    }
  }
}, {
  tableName: 'documento_verificacion',
  timestamps: false,
  hooks: {
    beforeCreate: (documento) => {
      if (!documento.fecha_subida) {
        documento.fecha_subida = new Date();
      }
    }
  }
});

