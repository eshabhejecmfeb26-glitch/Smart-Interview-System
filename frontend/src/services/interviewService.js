import api from './api';

export const interviewService = {
  getAllInterviews: async () => {
    const response = await api.get('/interviews');
    return response.data;
  },

  getInterviewsByInterviewerId: async (interviewerId) => {
    const response = await api.get(`/interviews/interviewer/${interviewerId}`);
    return response.data;
  },

  getInterviewsByApplicationId: async (applicationId) => {
    const response = await api.get(`/interviews/application/${applicationId}`);
    return response.data;
  },

  getInterviewById: async (id) => {
    const response = await api.get(`/interviews/${id}`);
    return response.data;
  },

  createInterview: async (interviewData) => {
    const response = await api.post('/interviews', interviewData);
    return response.data;
  },

  updateInterview: async (id, interviewData) => {
    const response = await api.put(`/interviews/${id}`, interviewData);
    return response.data;
  },

  deleteInterview: async (id) => {
    const response = await api.delete(`/interviews/${id}`);
    return response.data;
  },
};
