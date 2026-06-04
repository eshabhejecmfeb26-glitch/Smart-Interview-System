import api from './api';

export const profileService = {
  getProfileByUserId: async (userId) => {
    const response = await api.get(`/profile/user/${userId}`);
    return response.data;
  },

  createProfile: async (profileData) => {
    const response = await api.post('/profile', profileData);
    return response.data;
  },

  updateProfile: async (candidateId, profileData) => {
    const response = await api.put(`/profile/${candidateId}`, profileData);
    return response.data;
  },

  uploadResume: async (candidateId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post(`/profile/${candidateId}/upload-resume`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteProfile: async (candidateId) => {
    const response = await api.delete(`/profile/${candidateId}`);
    return response.data;
  },
};
