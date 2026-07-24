import axiosClient from './axiosClient';

export const getSocialLinks = () => axiosClient.get('/social').then((res) => res.data);

export const createSocialLink = (payload) => axiosClient.post('/social', payload).then((res) => res.data);

export const updateSocialLink = (id, payload) => axiosClient.put(`/social/${id}`, payload).then((res) => res.data);

export const deleteSocialLink = (id) => axiosClient.delete(`/social/${id}`).then((res) => res.data);
