import { SolicitudArriendo } from '../Models/solicitud_arriendo.js';

export const crearSolicitud = async (req, res) => {
  try {
    const solicitud = await SolicitudArriendo.create(req.body);
    res.status(201).json(solicitud);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const obtenerSolicitudes = async (req, res) => {
  try {
    const solicitudes = await SolicitudArriendo.findAll();
    res.json(solicitudes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const obtenerSolicitudPorId = async (req, res) => {
  try {
    const solicitud = await SolicitudArriendo.findByPk(req.params.id);
    if (!solicitud) {
      return res.status(404).json({ error: 'Solicitud no encontrada' });
    }
    res.json(solicitud);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const actualizarSolicitud = async (req, res) => {
  try {
    const [updated] = await SolicitudArriendo.update(req.body, {
      where: { solicitud_id: req.params.id }
    });
    if (updated) {
      const updatedSolicitud = await SolicitudArriendo.findByPk(req.params.id);
      return res.json(updatedSolicitud);
    }
    throw new Error('Solicitud no encontrada');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const eliminarSolicitud = async (req, res) => {
  try {
    const deleted = await SolicitudArriendo.destroy({
      where: { solicitud_id: req.params.id }
    });
    if (deleted) {
      return res.json({ message: 'Solicitud eliminada' });
    }
    throw new Error('Solicitud no encontrada');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};