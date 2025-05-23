import api from './api';

export const getContratos = async () => {
  const response = await api.get('/contratos');
  return response.data;
};

export const getContratoById = async (id) => {
  const response = await api.get(`/contratos/${id}`);
  return response.data;
};

export const createContrato = async (contratoData) => {
  const response = await api.post('/contratos', contratoData);
  return response.data;
};

export const updateContrato = async (id, contratoData) => {
  const response = await api.put(`/contratos/${id}`, contratoData);
  return response.data;
};

export const deleteContrato = async (id) => {
  const response = await api.delete(`/contratos/${id}`);
  return response.data;
};