import api from './api';

export const applicationService = {
  getAllApplications: async () => {
    const response = await api.get('/applications');
    return response.data;
  },

  getApplicationsByCandidateId: async (candidateId) => {
    const response = await api.get(`/applications/candidate/${candidateId}`);
    return response.data;
  },

  getApplicationsByJobId: async (jobId) => {
    const response = await api.get(`/applications/job/${jobId}`);
    return response.data;
  },

  getApplicationById: async (id) => {
    const response = await api.get(`/applications/${id}`);
    return response.data;
  },

  createApplication: async (candidateId, jobId) => {
    const response = await api.post('/applications', null, {
      params: { candidateId, jobId },
    });
    return response.data;
  },

  updateApplicationStatus: async (id, status) => {
    const response = await api.put(`/applications/${id}/status`, null, {
      params: { status },
    });
    return response.data;
  },

  deleteApplication: async (id) => {
    const response = await api.delete(`/applications/${id}`);
    return response.data;
  },
};
