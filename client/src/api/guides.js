import axiosClient, { API_BASE_URL } from './axiosClient';

export const getGuidePreviewUrl = (slug) => `${API_BASE_URL}/guides/${slug}/preview`;

export const getGuides = () => axiosClient.get('/guides').then((res) => res.data);

export const getGuideBySlug = (slug) => axiosClient.get(`/guides/${slug}`).then((res) => res.data);

export const getAllGuidesAdmin = () => axiosClient.get('/guides/admin').then((res) => res.data);

export const createGuide = (payload) => axiosClient.post('/guides', payload).then((res) => res.data);

export const updateGuide = (id, payload) => axiosClient.put(`/guides/${id}`, payload).then((res) => res.data);

export const deleteGuide = (id) => axiosClient.delete(`/guides/${id}`).then((res) => res.data);
