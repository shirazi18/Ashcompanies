import axiosClient from './axiosClient';

export const getTeam = () => axiosClient.get('/team').then((res) => res.data);

export const createTeamMember = (payload) => axiosClient.post('/team', payload).then((res) => res.data);

export const updateTeamMember = (id, payload) => axiosClient.put(`/team/${id}`, payload).then((res) => res.data);

export const deleteTeamMember = (id) => axiosClient.delete(`/team/${id}`).then((res) => res.data);
