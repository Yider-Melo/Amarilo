import { SolicitudArriendo, Propiedad, Usuario, Contrato } from '../Models/index.js';
import { logger } from '../Utils/index.js';

export class SolicitudController {
  static async crearSolicitud(req, res, next) {
    try {
      const { propiedad_id, mensaje } = req.body;
      const { usuario_id } = req.user;

      const propiedad = await Propiedad.findByPk(propiedad_id);
      if (!propiedad || propiedad.disponibilidad !== 'Disponible') {
        return res.status(400).json({ error: 'Propiedad no disponible' });
      }

      const solicitud = await SolicitudArriendo.create({
        propiedad_id,
        usuario_id,
        mensaje
      });

      res.status(201).json(solicitud);
    } catch (error) {
      logger.error(`Error creando solicitud: ${error.message}`);
      next(error);
    }
  }

  static async listarSolicitudes(req, res, next) {
    try {
      const { usuario_id } = req.user;
      const solicitudes = await SolicitudArriendo.findAll({
        where: { usuario_id },
        include: [
          {
            model: Propiedad,
            as: 'propiedad',
            include: [{
              model: Usuario,
              as: 'propietario',
              attributes: ['nombre', 'apellido']
            }]
          },
          {
            model: Contrato,
            as: 'contrato',
            required: false
          }
        ]
      });

      res.json(solicitudes);
    } catch (error) {
      logger.error(`Error listando solicitudes: ${error.message}`);
      next(error);
    }
  }

  static async cambiarEstadoSolicitud(req, res, next) {
    try {
      const { id } = req.params;
      const { estado } = req.body;
      const solicitud = await SolicitudArriendo.findByPk(id, {
        include: [{
          model: Propiedad,
          as: 'propiedad'
        }]
      });

      if (!solicitud) {
        return res.status(404).json({ error: 'Solicitud no encontrada' });
      }

      await solicitud.update({ estado });
      
      if (estado === 'Aprobada') {
        await solicitud.propiedad.update({ disponibilidad: 'No Disponible' });
      }

      res.json(solicitud);
    } catch (error) {
      logger.error(`Error cambiando estado de solicitud: ${error.message}`);
      next(error);
    }
  }
}