import { Router } from 'express';
import {
  crearContrato,
  obtenerContratos,
  obtenerContratoPorId,
  actualizarContrato,
  eliminarContrato
} from '../Controller/contratoController.js';

const router = Router();

router.post('/', crearContrato);
router.get('/', obtenerContratos);
router.get('/:id', obtenerContratoPorId);
router.put('/:id', actualizarContrato);
router.delete('/:id', eliminarContrato);

export default router;