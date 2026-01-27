import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { resumeService } from '../services/resumeService';
import Layout from '../components/Layout';
import { Briefcase, FileText, TrendingUp, Download, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const JobMatches = () => {
  const { jobId } = useParams();
  const [matches, setMatches] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, [jobId]);

  const fetchMatches = async () => {
    try {
      const data = await jobService.matchCandidates(jobId);
      setMatches(data);
    } catch (error) {
      toast.error('Failed to load matches');
    } finally {
      setLoading(false);
    }
  };

  const handleViewResume = async (resumeId) => {
    try {
      const blob = await resumeService.viewResume(resumeId);
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (error) {
      toast.error('Failed to view resume');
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

  const sortedMatches = matches?.rankedCandidates
    ? [...matches.rankedCandidates].sort((a, b) => b.matchScore - a.matchScore)
    : matches?.matches
    ? [...matches.matches].sort((a, b) => b.matchScore - a.matchScore)
    : [];

  return (
    <Layout>
      <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/dashboard" className="text-primary-600 hover:text-primary-700 text-sm mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Candidate Matches
          </h1>
          {matches?.jobTitle && (
            <p className="text-gray-600 mt-1">{matches.jobTitle}</p>
          )}
          {matches?.totalCandidates !== undefined && (
            <p className="text-sm text-gray-500 mt-1">
              {matches.totalCandidates} candidates found
            </p>
          )}
        </div>
      </div>

      {sortedMatches.length === 0 ? (
        <div className="card text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No candidates matched yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedMatches.map((match, idx) => {
            const resume = match.resume || match;
            const resumeId = resume._id || match.resumeId;
            return (
              <div key={resumeId || idx} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5 text-primary-600" />
                        <span className="text-2xl font-bold text-gray-900">
                          {Math.round(match.matchScore || 0)}%
                        </span>
                        <span className="text-sm text-gray-500">Match Score</span>
                      </div>
                      {resume.atsScore && (
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">ATS Score:</span>
                          <span className="text-lg font-semibold text-gray-900">
                            {Math.round(resume.atsScore)}%
                          </span>
                        </div>
                      )}
                    </div>

                    {match.candidate && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700">
                          Candidate: {match.candidate.name || match.candidate.email || 'Unknown'}
                        </p>
                      </div>
                    )}

                    {match.matchedSkills && match.matchedSkills.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-500 mb-2">Matched Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {match.matchedSkills.map((skill, skillIdx) => (
                            <span
                              key={skillIdx}
                              className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {resume.extractedSkills && resume.extractedSkills.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-500 mb-2">All Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {resume.extractedSkills.map((skill, skillIdx) => (
                            <span
                              key={skillIdx}
                              className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {resume.fileName && (
                      <div className="text-sm text-gray-500">
                        <p>File: {resume.fileName}</p>
                        {resume.status && <p>Status: {resume.status}</p>}
                      </div>
                    )}
                  </div>

                  <div className="ml-4 flex flex-col space-y-2">
                    {resumeId && (
                      <button
                        onClick={() => handleViewResume(resumeId)}
                        className="btn-primary text-sm flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Resume
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      </div>
    </Layout>
  );
};

export default JobMatches;
