import api from './api';

export const contactService = {
  getAllMessages: async () => {
    const response = await api.get('/contact');
    return response.data;
  },

  getMessageById: async (id) => {
    const response = await api.get(`/contact/${id}`);
    return response.data;
  },

  createMessage: async (messageData) => {
    const response = await api.post('/contact', messageData);
    return response.data;
  },

  deleteMessage: async (id) => {
    const response = await api.delete(`/contact/${id}`);
    return response.data;
  },
};
