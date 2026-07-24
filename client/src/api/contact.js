import axiosClient from './axiosClient';

export const sendContactMessage = (payload) => axiosClient.post('/contact', payload).then((res) => res.data);

export const getContactMessages = () => axiosClient.get('/contact').then((res) => res.data);

export const markMessageAsRead = (id) => axiosClient.patch(`/contact/${id}/read`).then((res) => res.data);

export const deleteContactMessage = (id) => axiosClient.delete(`/contact/${id}`).then((res) => res.data);
