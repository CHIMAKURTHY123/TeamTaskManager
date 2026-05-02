import api from './api';

export const getProjectMembers = (projectId) =>
  api.get(`/projects/${projectId}/members`);

export const getAllContacts = () =>
  api.get('/users/admin/all-contacts');
