import api from "../Services/api.js";

export const login = async (email, password) => {
  const response = await api.post('/usuarios/login', { email, password });
  return response.data;
};

export const register = async (userData) => {
  const response = await api.post('/usuarios', userData);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/usuarios/me');
  return response.data;
};

export const getUsers = async () => {
  const response = await api.get('/usuarios');
  return response.data;
};

export const getUserById = async (id) => {
  const response = await api.get(`/usuarios/${id}`);
  return response.data;
};

export const updateUser = async (id, userData) => {
  const response = await api.put(`/usuarios/${id}`, userData);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/usuarios/${id}`);
  return response.data;
};