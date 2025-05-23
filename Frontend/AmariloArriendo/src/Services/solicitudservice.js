import api from './api';

export const getSolicitudes = async () => {
  const response = await api.get('/solicitudes');
  return response.data;
};

export const getSolicitudById = async (id) => {
  const response = await api.get(`/solicitudes/${id}`);
  return response.data;
};

export const createSolicitud = async (solicitudData) => {
  const response = await api.post('/solicitudes', solicitudData);
  return response.data;
};

export const updateSolicitud = async (id, solicitudData) => {
  const response = await api.put(`/solicitudes/${id}`, solicitudData);
  return response.data;
};

export const deleteSolicitud = async (id) => {
  const response = await api.delete(`/solicitudes/${id}`);
  return response.data;
};