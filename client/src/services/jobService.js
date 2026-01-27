import api from './api';

export const jobService = {
  createJob: async (jobData) => {
    const response = await api.post('/jobs', jobData);
    return response.data;
  },

  getJobs: async () => {
    const response = await api.get('/jobs');
    return response.data;
  },

  matchCandidates: async (jobId) => {
    const response = await api.get(`/jobs/${jobId}/match`);
    return response.data;
  },
};
