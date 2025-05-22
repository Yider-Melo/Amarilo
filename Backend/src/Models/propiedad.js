import { DataTypes } from 'sequelize';
import sequelize from '../Config/BaseDatos.js';

export const Propiedad = sequelize.define('propiedad', {
  propiedad_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  direccion: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  precio_mensual: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  disponibilidad: {
    type: DataTypes.STRING(15),
    defaultValue: 'Disponible',
    validate: {
      isIn: [['Disponible', 'No Disponible', 'En Proceso']]
    }
  },
  fecha_publicacion: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'propiedad',
  timestamps: false
});
