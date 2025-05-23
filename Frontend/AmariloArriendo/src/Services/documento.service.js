import api from './api';

export const getDocumentos = async () => {
  const response = await api.get('/documentos');
  return response.data;
};

export const getDocumentoById = async (id) => {
  const response = await api.get(`/documentos/${id}`);
  return response.data;
};

export const createDocumento = async (documentoData) => {
  const response = await api.post('/documentos', documentoData);
  return response.data;
};

export const updateDocumento = async (id, documentoData) => {
  const response = await api.put(`/documentos/${id}`, documentoData);
  return response.data;
};

export const deleteDocumento = async (id) => {
  const response = await api.delete(`/documentos/${id}`);
  return response.data;
};