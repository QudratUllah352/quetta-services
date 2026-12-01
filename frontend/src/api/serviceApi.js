import API from './axios';

export const getServices = async (params = {}) => {
  const { data } = await API.get('/services', { params });
  return data;
};

export const getService = async (id) => {
  const { data } = await API.get(`/services/${id}`);
  return data;
};

export const getMyServices = async () => {
  const { data } = await API.get('/services/mine');
  return data;
};

export const createService = async (serviceData) => {
  const { data } = await API.post('/services', serviceData);
  return data;
};

export const updateService = async (id, serviceData) => {
  const { data } = await API.put(`/services/${id}`, serviceData);
  return data;
};

export const deleteService = async (id) => {
  const { data } = await API.delete(`/services/${id}`);
  return data;
};

export const getCategories = async () => {
  const { data } = await API.get('/categories');
  return data;
};
