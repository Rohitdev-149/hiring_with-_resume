import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardService } from '../services/dashboardService';
import { jobService } from '../services/jobService';
import Layout from '../components/Layout';
import { Briefcase, Users, TrendingUp, FileText, Plus, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [minATS, setMinATS] = useState(60);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
    fetchJobs();
  }, [minATS]);

  const fetchDashboardData = async () => {
    try {
      const data = await dashboardService.getRecruiterDashboard(minATS);
      setDashboardData(data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Calculate aggregated stats from dashboard data
  const stats = dashboardData
    ? {
        totalJobs: dashboardData.length,
        totalCandidates: dashboardData.reduce(
          (sum, job) => sum + (job.totalCandidates || 0),
          0
        ),
        averageMatchScore:
          dashboardData.length > 0
            ? dashboardData.reduce(
                (sum, job) => sum + (job.averageMatchScore || 0),
                0
              ) / dashboardData.length
            : 0,
        topMatches: dashboardData
          .flatMap((job) =>
            (job.topCandidates || []).map((candidate) => ({
              ...candidate,
              jobTitle: job.jobTitle,
              candidateName:
                candidate.candidate?.name || 'Unknown Candidate',
            }))
          )
          .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
          .slice(0, 10),
      }
    : null;

  const fetchJobs = async () => {
    try {
      const response = await jobService.getJobs();
      setJobs(response.jobs || response || []);
    } catch (error) {
      toast.error('Failed to load jobs');
    }
  };

  const handleMatchCandidates = async (jobId) => {
    try {
      toast.loading('Matching candidates...');
      const result = await jobService.matchCandidates(jobId);
      toast.dismiss();
      const matchCount = result.matches?.length || result.candidates?.length || 0;
      toast.success(`Found ${matchCount} matches`);
      fetchDashboardData();
      fetchJobs();
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || 'Failed to match candidates');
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
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Recruiter Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage jobs and find the best candidates
            </p>
          </div>
          <button
            onClick={() => navigate('/jobs/create')}
            className="btn-primary flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Job
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 rounded-lg">
                <Briefcase className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Jobs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats?.totalJobs || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Candidates</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats?.totalCandidates || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Match Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats?.averageMatchScore?.toFixed(1) || '0.0'}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Minimum ATS Score Filter
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={minATS}
            onChange={(e) => setMinATS(e.target.value)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span className="font-medium text-primary-600">{minATS}%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Jobs with Candidates - Grouped by Job */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Jobs & Applications</h2>
          {jobs.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No jobs created yet</p>
              <button
                onClick={() => navigate('/jobs/create')}
                className="mt-4 btn-primary"
              >
                Create Your First Job
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job) => {
                const jobData = dashboardData?.find((jd) => jd.jobId === job._id);
                const candidatesForThisJob = jobData?.topCandidates || [];
                
                return (
                  <div
                    key={job._id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white"
                  >
                    {/* Job Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                          {jobData && (
                            <span className="px-3 py-1 text-sm bg-primary-100 text-primary-800 rounded-full font-medium">
                              {jobData.totalCandidates || 0} {jobData.totalCandidates === 1 ? 'Candidate' : 'Candidates'}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {job.skills?.slice(0, 5).map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 text-xs bg-primary-100 text-primary-800 rounded"
                            >
                              {skill}
                            </span>
                          ))}
                          {job.skills?.length > 5 && (
                            <span className="px-2 py-1 text-xs text-gray-600">
                              +{job.skills.length - 5} more
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{job.location || 'Remote'}</span>
                          <span>•</span>
                          <span className="capitalize">{job.employmentType}</span>
                          <span>•</span>
                          <span className="capitalize">{job.status}</span>
                          {jobData && jobData.averageMatchScore > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-primary-600 font-medium">
                                Avg Match: {jobData.averageMatchScore}%
                              </span>
                            </>
                          )}
                        {!jobData && (
                          <>
                            <span>•</span>
                            <span className="text-gray-500 text-xs">No applications yet</span>
                          </>
                        )}
                        </div>
                      </div>
                      <div className="ml-4 flex flex-col gap-2">
                        <button
                          onClick={() => handleMatchCandidates(job._id)}
                          className="btn-primary text-sm whitespace-nowrap"
                        >
                          Match Candidates
                        </button>
                        {candidatesForThisJob.length > 0 && (
                          <Link
                            to={`/jobs/${job._id}/matches`}
                            className="btn-secondary text-sm whitespace-nowrap text-center"
                          >
                            <Eye className="h-4 w-4 inline mr-1" />
                            View All Matches
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Candidates for This Specific Job */}
                    {candidatesForThisJob.length > 0 ? (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-semibold text-gray-700 mb-3">
                          Candidates for this job:
                        </h4>
                        <div className="space-y-3">
                          {candidatesForThisJob.map((candidate, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                              <div className="flex items-center space-x-3 flex-1">
                                <FileText className="h-6 w-6 text-primary-600 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-gray-900">
                                    {candidate.candidate?.name || candidate.candidate?.email || 'Unknown Candidate'}
                                  </p>
                                  {candidate.matchedSkills && candidate.matchedSkills.length > 0 ? (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {candidate.matchedSkills.slice(0, 5).map((skill, skillIdx) => (
                                        <span
                                          key={skillIdx}
                                          className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded"
                                        >
                                          {skill}
                                        </span>
                                      ))}
                                      {candidate.matchedSkills.length > 5 && (
                                        <span className="px-2 py-0.5 text-xs text-gray-500">
                                          +{candidate.matchedSkills.length - 5} more
                                        </span>
                                      )}
                                    </div>
                                  ) : candidate.status === 'uploaded' ? (
                                    <p className="text-xs text-gray-500 mt-1">
                                      Resume uploaded, parsing in progress...
                                    </p>
                                  ) : null}
                                </div>
                              </div>
                              <div className="flex items-center gap-4 ml-4">
                                {candidate.matchScore > 0 ? (
                                  <>
                                    <div className="text-right">
                                      <div className="text-sm font-medium text-gray-700">Match</div>
                                      <div className="text-lg font-bold text-primary-600">
                                        {candidate.matchScore?.toFixed(1)}%
                                      </div>
                                    </div>
                                    {candidate.atsScore > 0 && (
                                      <div className="text-right">
                                        <div className="text-sm font-medium text-gray-700">ATS</div>
                                        <div className="text-lg font-bold text-gray-900">
                                          {candidate.atsScore?.toFixed(1)}%
                                        </div>
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <div className="text-right">
                                    <div className="text-sm font-medium text-gray-500">
                                      {candidate.status === 'uploaded' ? 'Processing...' : 'Not Scored'}
                                    </div>
                                  </div>
                                )}
                                {candidate.resumeId && (
                                  <Link
                                    to={`/jobs/${job._id}/matches`}
                                    className="btn-secondary text-xs px-3 py-1"
                                  >
                                    View
                                  </Link>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                        {jobData && jobData.totalCandidates > 5 && (
                          <div className="mt-3 text-center">
                            <Link
                              to={`/jobs/${job._id}/matches`}
                              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                            >
                              View all {jobData.totalCandidates} candidates →
                            </Link>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="mt-4 pt-4 border-t border-gray-200 text-center py-4">
                        <p className="text-sm text-gray-500">
                          No candidates have applied to this job yet.
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Click "Match Candidates" to find potential matches from all resumes.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </Layout>
  );
};

export default Dashboard;
