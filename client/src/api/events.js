import axiosClient from './axiosClient';

export const getEvents = () => axiosClient.get('/events').then((res) => res.data);

export const getEventBySlug = (slug) => axiosClient.get(`/events/${slug}`).then((res) => res.data);

export const getAllEventsAdmin = () => axiosClient.get('/events/admin').then((res) => res.data);

export const createEvent = (payload) => axiosClient.post('/events', payload).then((res) => res.data);

export const updateEvent = (id, payload) => axiosClient.put(`/events/${id}`, payload).then((res) => res.data);

export const deleteEvent = (id) => axiosClient.delete(`/events/${id}`).then((res) => res.data);
