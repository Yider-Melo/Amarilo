import { Propiedad } from '../Models/propiedad.js';

export const crearPropiedad = async (req, res) => {
  try {
    const propiedad = await Propiedad.create(req.body);
    res.status(201).json(propiedad);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const obtenerPropiedades = async (req, res) => {
  try {
    const propiedades = await Propiedad.findAll();
    res.json(propiedades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const obtenerPropiedadPorId = async (req, res) => {
  try {
    const propiedad = await Propiedad.findByPk(req.params.id);
    if (!propiedad) {
      return res.status(404).json({ error: 'Propiedad no encontrada' });
    }
    res.json(propiedad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const actualizarPropiedad = async (req, res) => {
  try {
    const [updated] = await Propiedad.update(req.body, {
      where: { propiedad_id: req.params.id }
    });
    if (updated) {
      const updatedPropiedad = await Propiedad.findByPk(req.params.id);
      return res.json(updatedPropiedad);
    }
    throw new Error('Propiedad no encontrada');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const eliminarPropiedad = async (req, res) => {
  try {
    const deleted = await Propiedad.destroy({
      where: { propiedad_id: req.params.id }
    });
    if (deleted) {
      return res.json({ message: 'Propiedad eliminada' });
    }
    throw new Error('Propiedad no encontrada');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};