import api from './api';

export const resumeService = {
  uploadResume: async (jobId, file) => {
    const formData = new FormData();
    formData.append('resume', file);
    const response = await api.post(`/resumes/upload/${jobId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getAllResumes: async () => {
    const response = await api.get('/resumes');
    return response.data;
  },

  viewResume: async (resumeId) => {
    const response = await api.get(`/resumes/${resumeId}/view`, {
      responseType: 'blob',
    });
    return response.data;
  },
};
