import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/Layout';
import { Briefcase, Users, TrendingUp, FileText } from 'lucide-react';

const Home = () => {
  const { user, isRecruiter, isCandidate } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isRecruiter) {
      navigate('/dashboard');
    } else if (isCandidate) {
      navigate('/jobs');
    }
  }, [isRecruiter, isCandidate, navigate]);

  return (
    <Layout>
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Resume Selection
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          AI-Powered Job Matching Platform
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="card">
            <Briefcase className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">For Recruiters</h3>
            <p className="text-gray-600 text-sm">
              Post jobs and find the best candidates with AI-powered matching
            </p>
          </div>

          <div className="card">
            <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">For Candidates</h3>
            <p className="text-gray-600 text-sm">
              Browse opportunities and upload your resume to get matched
            </p>
          </div>

          <div className="card">
            <TrendingUp className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Smart Matching</h3>
            <p className="text-gray-600 text-sm">
              Advanced ATS scoring and skill matching for better results
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
