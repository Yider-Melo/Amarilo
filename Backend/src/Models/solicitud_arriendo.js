import { DataTypes } from 'sequelize';
import sequelize from '../Config/BaseDatos.js';

export const SolicitudArriendo = sequelize.define('solicitud_arriendo', {
  solicitud_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  estado: {
    type: DataTypes.STRING(10),
    defaultValue: 'Pendiente',
    validate: {
      isIn: [['Pendiente', 'Aprobada', 'Rechazada']]
    }
  },
  fecha_solicitud: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW
  },
  mensaje: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'solicitud_arriendo',
  timestamps: false
});

