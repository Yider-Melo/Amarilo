import { Router } from 'express';
import {
  crearDocumento,
  obtenerDocumentos,
  obtenerDocumentoPorId,
  actualizarDocumento,
  eliminarDocumento
} from '../Controller/DocumentoVerificacionController.js';

const router = Router();

router.post('/', crearDocumento);
router.get('/', obtenerDocumentos);
router.get('/:id', obtenerDocumentoPorId);
router.put('/:id', actualizarDocumento);
router.delete('/:id', eliminarDocumento);

export default router;