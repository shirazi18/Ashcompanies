import axiosClient from './axiosClient';

export const sendChatMessage = (messages) => axiosClient.post('/chat', { messages }).then((res) => res.data);