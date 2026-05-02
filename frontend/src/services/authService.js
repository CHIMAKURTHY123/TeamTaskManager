import api from './api';

export const login = (credentials) => api.post('/auth/login', credentials);
export const register = (data) => api.post('/auth/register', data);
export const getToken = () => localStorage.getItem('task_manager_token');
export const setToken = (token) => localStorage.setItem('task_manager_token', token);
export const removeToken = () => localStorage.removeItem('task_manager_token');
export const setUser = (user) => localStorage.setItem('task_manager_user', JSON.stringify(user));
export const getUser = () => {
  const user = localStorage.getItem('task_manager_user');
  return user ? JSON.parse(user) : null;
};
export const removeUser = () => localStorage.removeItem('task_manager_user');
