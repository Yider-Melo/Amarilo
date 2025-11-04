import { Router } from 'express';
import {
  crearUsuario,
  obtenerUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario,
  loginUsuario // ← IMPORTACIÓN NUEVA
} from '../Controller/UsuarioController.js';

const router = Router();

// RUTA DE LOGIN - NUEVA
router.post('/login', loginUsuario);

// Rutas existentes
router.post('/', crearUsuario);
router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUsuarioPorId);
router.put('/:id', actualizarUsuario);
router.delete('/:id', eliminarUsuario);

export default router;