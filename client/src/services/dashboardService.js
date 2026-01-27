import api from './api';

export const dashboardService = {
  getRecruiterDashboard: async (minATS = 60) => {
    const response = await api.get(`/dashboard/recruiter?minATS=${minATS}`);
    return response.data;
  },
};
