import api from './api';

export const getPropiedades = async () => {
  const response = await api.get('/propiedades');
  return response.data;
};

export const getPropiedadById = async (id) => {
  const response = await api.get(`/propiedades/${id}`);
  return response.data;
};

export const createPropiedad = async (propiedadData) => {
  const response = await api.post('/propiedades', propiedadData);
  return response.data;
};

export const updatePropiedad = async (id, propiedadData) => {
  const response = await api.put(`/propiedades/${id}`, propiedadData);
  return response.data;
};

export const deletePropiedad = async (id) => {
  const response = await api.delete(`/propiedades/${id}`);
  return response.data;
};