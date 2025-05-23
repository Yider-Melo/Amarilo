import { Contrato } from '../Models/contrato.js';

export const crearContrato = async (req, res) => {
  try {
    const contrato = await Contrato.create(req.body);
    res.status(201).json(contrato);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const obtenerContratos = async (req, res) => {
  try {
    const contratos = await Contrato.findAll();
    res.json(contratos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const obtenerContratoPorId = async (req, res) => {
  try {
    const contrato = await Contrato.findByPk(req.params.id);
    if (!contrato) {
      return res.status(404).json({ error: 'Contrato no encontrado' });
    }
    res.json(contrato);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const actualizarContrato = async (req, res) => {
  try {
    const [updated] = await Contrato.update(req.body, {
      where: { contrato_id: req.params.id }
    });
    if (updated) {
      const updatedContrato = await Contrato.findByPk(req.params.id);
      return res.json(updatedContrato);
    }
    throw new Error('Contrato no encontrado');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const eliminarContrato = async (req, res) => {
  try {
    const deleted = await Contrato.destroy({
      where: { contrato_id: req.params.id }
    });
    if (deleted) {
      return res.json({ message: 'Contrato eliminado' });
    }
    throw new Error('Contrato no encontrado');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};