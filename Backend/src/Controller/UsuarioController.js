import jwt from 'jsonwebtoken';
import { Usuario } from '../Models/usuario.js';

export const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('Intento de login para:', email);

    // Validar campos requeridos
    if (!email || !password) {
      return res.status(400).json({
        error: 'Email y contraseña son requeridos',
        camposFaltantes: {
          email: !email,
          password: !password,
        },
      });
    }

    // Buscar usuario por email
    const usuario = await Usuario.findOne({ where: { email } });

    if (!usuario) {
      console.log('Usuario no encontrado:', email);
      return res.status(401).json({
        error: 'Credenciales inválidas',
        detalles: 'El email no está registrado',
      });
    }

    // Verificar contraseña (actualmente sin hash)
    const passwordValida = password === usuario.password;

    if (!passwordValida) {
      console.log('Contraseña incorrecta para:', email);
      return res.status(401).json({
        error: 'Credenciales inválidas',
        detalles: 'La contraseña es incorrecta',
      });
    }

    console.log('Login exitoso para:', email);

    // Crear token JWT con información básica del usuario
    const token = jwt.sign(
      {
        id: usuario.usuario_id,
        email: usuario.email,
        tipo: usuario.tipo,
      },
      process.env.JWT_SECRET || 'clave_secreta_temporal',
      { expiresIn: '2h' } // tiempo de expiración
    );

    // Construir respuesta sin exponer el password
    const usuarioResponse = {
      usuario_id: usuario.usuario_id,
      nombre: usuario.nombre,
      email: usuario.email,
      tipo: usuario.tipo,
      verificado: usuario.verificado,
    };

    // Enviar token + usuario
    res.json({
      message: 'Login exitoso',
      token,           // 👈 agregado
      user: usuarioResponse, // 👈 renombrado para coincidir con tu frontend
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      error: 'Error interno del servidor',
      detalles: error.message,
    });
  }
};


// FUNCIONES EXISTENTES
export const crearUsuario = async (req, res) => {
  try {
    // Validación manual de campos requeridos
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) {
      return res.status(400).json({ 
        error: 'Nombre, email y password son requeridos',
        camposFaltantes: {
          nombre: !nombre,
          email: !email,
          password: !password
        }
      });
    }

    // Crear usuario con valores por defecto
    const usuarioData = {
      ...req.body,
      tipo: req.body.tipo || 'arrendatario',
      verificado: req.body.verificado || false
    };

    const usuario = await Usuario.create(usuarioData);
    
    // No devolver información sensible
    const usuarioResponse = {
      usuario_id: usuario.usuario_id,
      nombre: usuario.nombre,
      email: usuario.email,
      tipo: usuario.tipo,
      verificado: usuario.verificado
    };

    res.status(201).json(usuarioResponse);
  } catch (error) {
    console.error('Error al crear usuario:', error);
    
    let errorMessage = 'Error al crear usuario';
    let detallesError = error.message;
    
    // Manejo específico para errores de Sequelize
    if (error.name === 'SequelizeUniqueConstraintError') {
      errorMessage = 'El email ya está registrado';
      detallesError = 'El email proporcionado ya existe en el sistema';
    } else if (error.name === 'SequelizeValidationError') {
      errorMessage = 'Error de validación';
      detallesError = error.errors.map(e => e.message).join(', ');
    }
    
    res.status(400).json({ 
      error: errorMessage,
      detalles: detallesError
    });
  }
};

export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: ['usuario_id', 'nombre', 'email', 'tipo', 'verificado'] // Excluir datos sensibles
    });
    res.json(usuarios);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ 
      error: 'Error al obtener la lista de usuarios',
      detalles: error.message 
    });
  }
};

export const obtenerUsuarioPorId = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id, {
      attributes: ['usuario_id', 'nombre', 'email', 'tipo', 'verificado']
    });
    
    if (!usuario) {
      return res.status(404).json({ 
        error: 'Usuario no encontrado',
        detalles: `No existe un usuario con ID ${req.params.id}`
      });
    }
    
    res.json(usuario);
  } catch (error) {
    console.error(`Error al obtener usuario ${req.params.id}:`, error);
    res.status(500).json({ 
      error: 'Error al obtener el usuario',
      detalles: error.message 
    });
  }
};

export const actualizarUsuario = async (req, res) => {
  try {
    // Validar campos a actualizar
    if (req.body.password) {
      return res.status(400).json({
        error: 'No se puede actualizar la contraseña directamente',
        detalles: 'Use el endpoint específico para cambiar contraseña'
      });
    }

    const [updated] = await Usuario.update(req.body, {
      where: { usuario_id: req.params.id },
      returning: true,
      individualHooks: true
    });
    
    if (updated) {
      const updatedUsuario = await Usuario.findByPk(req.params.id, {
        attributes: ['usuario_id', 'nombre', 'email', 'tipo', 'verificado']
      });
      return res.json(updatedUsuario);
    }
    
    throw new Error('Usuario no encontrado');
  } catch (error) {
    console.error(`Error al actualizar usuario ${req.params.id}:`, error);
    
    let errorMessage = 'Error al actualizar usuario';
    let detallesError = error.message;
    
    if (error.name === 'SequelizeValidationError') {
      errorMessage = 'Error de validación';
      detallesError = error.errors.map(e => e.message).join(', ');
    }
    
    res.status(400).json({ 
      error: errorMessage,
      detalles: detallesError
    });
  }
};

export const eliminarUsuario = async (req, res) => {
  try {
    const deleted = await Usuario.destroy({
      where: { usuario_id: req.params.id }
    });
    
    if (deleted) {
      return res.json({ 
        message: 'Usuario eliminado correctamente',
        usuario_id: req.params.id
      });
    }
    
    throw new Error('Usuario no encontrado');
  } catch (error) {
    console.error(`Error al eliminar usuario ${req.params.id}:`, error);
    res.status(500).json({ 
      error: 'Error al eliminar el usuario',
      detalles: error.message 
    });
  }
};