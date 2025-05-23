import { Router } from 'express';
import {
  crearPropiedad,
  obtenerPropiedades,
  obtenerPropiedadPorId,
  actualizarPropiedad,
  eliminarPropiedad
} from '../Controller/propiedadController.js';

const router = Router();

router.post('/', crearPropiedad);
router.get('/', obtenerPropiedades);
router.get('/:id', obtenerPropiedadPorId);
router.put('/:id', actualizarPropiedad);
router.delete('/:id', eliminarPropiedad);

export default router;