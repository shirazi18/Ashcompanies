import axiosClient from './axiosClient';

export const login = (email, password) => axiosClient.post('/auth/login', { email, password }).then((res) => res.data);

export const getMe = () => axiosClient.get('/auth/me').then((res) => res.data);

export const changePassword = (currentPassword, newPassword) =>
  axiosClient.put('/auth/change-password', { currentPassword, newPassword }).then((res) => res.data);
