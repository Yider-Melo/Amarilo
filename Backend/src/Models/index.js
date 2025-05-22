import { Usuario } from './usuario.js';
import { Propiedad } from './propiedad.js';
import { SolicitudArriendo } from './solicitud_arriendo.js';
import { Contrato } from './contrato.js';
import { DocumentoVerificacion } from './documento_verificacion.js';

// Aqui estan la llaves foraneas, las conexiones de la base de datos
export function setupRelations() {

  // Un usuario puede tener muchas propiedades
  Usuario.hasMany(Propiedad, {
    foreignKey: 'usuario_id',
    as: 'propiedades'
  });
  Propiedad.belongsTo(Usuario, {
    foreignKey: 'usuario_id',
    as: 'propietario'
  });

  // Un usuario puede tener muchas solicitudes
  Usuario.hasMany(SolicitudArriendo, {
    foreignKey: 'usuario_id',
    as: 'solicitudes'
  });
  SolicitudArriendo.belongsTo(Usuario, {
    foreignKey: 'usuario_id',
    as: 'solicitante'
  });

  // Una propiedad puede tener muchas solicitudes
  Propiedad.hasMany(SolicitudArriendo, {
    foreignKey: 'propiedad_id',
    as: 'solicitudes'
  });
  SolicitudArriendo.belongsTo(Propiedad, {
    foreignKey: 'propiedad_id',
    as: 'propiedad'
  });

  // Una solicitud tiene un solo contrato
  SolicitudArriendo.hasOne(Contrato, {
    foreignKey: 'solicitud_id',
    as: 'contrato'
  });
  Contrato.belongsTo(SolicitudArriendo, {
    foreignKey: 'solicitud_id',
    as: 'solicitud'
  });

  // Un usuario genera o tiene muchos documentos
  Usuario.hasMany(DocumentoVerificacion, {
    foreignKey: 'usuario_id',
    as: 'documentos'
  });
  DocumentoVerificacion.belongsTo(Usuario, {
    foreignKey: 'usuario_id',
    as: 'usuario'
  });
}

export {
  Usuario,
  Propiedad,
  SolicitudArriendo,
  Contrato,
  DocumentoVerificacion,
  setupRelations
};