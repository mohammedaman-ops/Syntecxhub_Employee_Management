import axios from 'axios';

const API = axios.create({
  baseURL: '/api/employees',
});

export const fetchEmployees = (params) => API.get('/', { params });
export const fetchEmployee = (id) => API.get(`/${id}`);
export const createEmployee = (data) => API.post('/', data);
export const updateEmployee = (id, data) => API.put(`/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/${id}`);
export const fetchStats = () => API.get('/stats');
