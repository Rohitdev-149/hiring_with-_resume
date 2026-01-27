import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobService } from '../services/jobService';
import Layout from '../components/Layout';
import { Briefcase, MapPin, Clock, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await jobService.getJobs();
      setJobs(response.jobs || response || []);
    } catch (error) {
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadResume = async (jobId, file) => {
    if (!file) {
      toast.error('Please select a file');
      return;
    }

    try {
      toast.loading('Uploading resume...');
      const { resumeService } = await import('../services/resumeService');
      await resumeService.uploadResume(jobId, file);
      toast.dismiss();
      toast.success('Resume uploaded successfully!');
      setShowUploadModal(false);
      setSelectedJob(null);
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || 'Failed to upload resume');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Browse Jobs</h1>
          <p className="mt-1 text-sm text-gray-600">
            Find your next opportunity and upload your resume
          </p>
        </div>

        {jobs.length === 0 ? (
          <div className="card text-center py-12">
            <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No jobs available at the moment</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {jobs.map((job) => (
              <div key={job._id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-gray-600 mt-2">{job.description}</p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {job.skills?.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 mt-4 text-sm text-gray-600">
                      {job.location && (
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                      )}
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {job.employmentType}
                      </div>
                      {job.experience && (
                        <span>
                          {job.experience.min || 0} - {job.experience.max || '∞'} years
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="ml-6">
                    <button
                      onClick={() => {
                        setSelectedJob(job);
                        setShowUploadModal(true);
                      }}
                      className="btn-primary flex items-center"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Upload Resume for {selectedJob.title}
            </h2>
            <ResumeUploadForm
              jobId={selectedJob._id}
              onSubmit={handleUploadResume}
              onCancel={() => {
                setShowUploadModal(false);
                setSelectedJob(null);
              }}
            />
          </div>
        </div>
      )}
    </Layout>
  );
};

const ResumeUploadForm = ({ jobId, onSubmit, onCancel }) => {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        setFileError('Please upload a PDF file');
        setFile(null);
        return;
      }
      if (selectedFile.size > 10 * 1024 * 1024) {
        setFileError('File size must be less than 10MB');
        setFile(null);
        return;
      }
      setFileError('');
      setFile(selectedFile);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) {
      onSubmit(jobId, file);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Resume (PDF)
        </label>
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="input-field"
          required
        />
        {fileError && <p className="text-sm text-red-600 mt-1">{fileError}</p>}
        {file && (
          <p className="text-sm text-green-600 mt-1">Selected: {file.name}</p>
        )}
      </div>

      <div className="flex gap-4">
        <button type="submit" disabled={!file} className="btn-primary flex-1">
          Upload Resume
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default Jobs;
