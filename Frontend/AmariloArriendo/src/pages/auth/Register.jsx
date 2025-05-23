import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContex'; 

const RegisterContainer = styled.div`
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 5px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
  
  label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
  }
  
  input, select {
    width: 100%;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 10px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  
  &:hover {
    background-color: #45a049;
  }
`;

const ErrorMessage = styled.div`
  color: #d32f2f;
  background-color: #fde8e8;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
`;

const Register = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    tipo: 'inquilino',
    password: ''
  });
  
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    // Validación frontend
    if (!formData.nombre || !formData.email || !formData.password) {
      setIsSubmitting(false);
      return setError('Nombre, email y contraseña son requeridos');
    }

    try {
      await register({
        nombre: formData.nombre,
        apellido: formData.apellido,
        email: formData.email,
        telefono: formData.telefono || null,
        tipo: formData.tipo,
        password: formData.password
      });
      navigate('/');
    } catch (err) {
      console.error('Error en registro:', err.response?.data);
      setError(
        err.response?.data?.message || 
        err.message || 
        'Error al registrar. Por favor, verifica tus datos.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <RegisterContainer>
      <h2>Registrarse</h2>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <label>Nombre*:</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            minLength="2"
          />
        </FormGroup>
        
        <FormGroup>
          <label>Apellido:</label>
          <input
            type="text"
            name="apellido"
            value={formData.apellido}
            onChange={handleChange}
          />
        </FormGroup>
        
        <FormGroup>
          <label>Email*:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </FormGroup>
        
        <FormGroup>
          <label>Teléfono:</label>
          <input
            type="tel"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
          />
        </FormGroup>
        
        <FormGroup>
          <label>Tipo de usuario:</label>
          <select 
            name="tipo" 
            value={formData.tipo} 
            onChange={handleChange}
          >
            <option value="Inquilino">Inquilino</option>
            <option value="Propietario">Propietario</option>
          </select>
        </FormGroup>
        
        <FormGroup>
          <label>Contraseña*:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="6"
          />
        </FormGroup>
        
        <SubmitButton 
          type="submit" 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Registrando...' : 'Registrarse'}
        </SubmitButton>
      </form>
    </RegisterContainer>
  );
};

export default Register;