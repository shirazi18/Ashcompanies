import axiosClient from './axiosClient';

export const getNews = () => axiosClient.get('/news').then((res) => res.data);

export const getNewsBySlug = (slug) => axiosClient.get(`/news/${slug}`).then((res) => res.data);

export const getAllNewsAdmin = () => axiosClient.get('/news/admin').then((res) => res.data);

export const createNews = (payload) => axiosClient.post('/news', payload).then((res) => res.data);

export const updateNews = (id, payload) => axiosClient.put(`/news/${id}`, payload).then((res) => res.data);

export const deleteNews = (id) => axiosClient.delete(`/news/${id}`).then((res) => res.data);
