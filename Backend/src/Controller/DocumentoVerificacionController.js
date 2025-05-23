import { DocumentoVerificacion } from '../Models/documento_verificacion.js';

export const crearDocumento = async (req, res) => {
  try {
    const documento = await DocumentoVerificacion.create(req.body);
    res.status(201).json(documento);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const obtenerDocumentos = async (req, res) => {
  try {
    const documentos = await DocumentoVerificacion.findAll();
    res.json(documentos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const obtenerDocumentoPorId = async (req, res) => {
  try {
    const documento = await DocumentoVerificacion.findByPk(req.params.id);
    if (!documento) {
      return res.status(404).json({ error: 'Documento no encontrado' });
    }
    res.json(documento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const actualizarDocumento = async (req, res) => {
  try {
    const [updated] = await DocumentoVerificacion.update(req.body, {
      where: { documento_id: req.params.id }
    });
    if (updated) {
      const updatedDocumento = await DocumentoVerificacion.findByPk(req.params.id);
      return res.json(updatedDocumento);
    }
    throw new Error('Documento no encontrado');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const eliminarDocumento = async (req, res) => {
  try {
    const deleted = await DocumentoVerificacion.destroy({
      where: { documento_id: req.params.id }
    });
    if (deleted) {
      return res.json({ message: 'Documento eliminado' });
    }
    throw new Error('Documento no encontrado');
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};