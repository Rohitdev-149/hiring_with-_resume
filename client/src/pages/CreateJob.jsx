import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobService } from '../services/jobService';
import { getErrorMessage } from '../utils/errorHandler';
import Layout from '../components/Layout';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateJob = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skills: [],
    location: '',
    employmentType: 'full-time',
    experience: {
      min: '',
      max: '',
    },
  });
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'min' || name === 'max') {
      setFormData({
        ...formData,
        experience: {
          ...formData.experience,
          [name]: value ? parseInt(value) : '',
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()],
      });
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((skill) => skill !== skillToRemove),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Clean up the data before sending
      const jobData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        skills: formData.skills.filter(skill => skill.trim().length > 0),
        ...(formData.location && { location: formData.location.trim() }),
        ...(formData.employmentType && { employmentType: formData.employmentType }),
        ...(formData.experience.min !== '' || formData.experience.max !== '' ? {
          experience: {
            ...(formData.experience.min !== '' && { min: parseInt(formData.experience.min) }),
            ...(formData.experience.max !== '' && { max: parseInt(formData.experience.max) }),
          }
        } : {}),
      };
      await jobService.createJob(jobData);
      toast.success('Job created successfully!');
      navigate('/dashboard');
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      toast.error(errorMessage, { duration: 5000 });
      console.error('Job creation error:', error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Create New Job</h1>
          <p className="mt-1 text-sm text-gray-600">
            Fill in the details to post a new job opening
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Job Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              className="input-field"
              placeholder="e.g., Senior Software Engineer"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Job Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={6}
              className="input-field"
              placeholder="Describe the role, responsibilities, and requirements..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Required Skills *
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                className="input-field flex-1"
                placeholder="Add a skill (e.g., React, Python)"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAddSkill(e);
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="btn-secondary whitespace-nowrap"
              >
                Add Skill
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-2 hover:text-primary-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </span>
              ))}
            </div>
            {formData.skills.length === 0 && (
              <p className="text-xs text-gray-500 mt-1">Add at least one skill</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                className="input-field"
                placeholder="e.g., San Francisco, CA"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div>
              <label
                htmlFor="employmentType"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Employment Type
              </label>
              <select
                id="employmentType"
                name="employmentType"
                className="input-field"
                value={formData.employmentType}
                onChange={handleChange}
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="min" className="block text-sm font-medium text-gray-700 mb-1">
                Min Experience (years)
              </label>
              <input
                type="number"
                id="min"
                name="min"
                min="0"
                className="input-field"
                placeholder="0"
                value={formData.experience.min}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="max" className="block text-sm font-medium text-gray-700 mb-1">
                Max Experience (years)
              </label>
              <input
                type="number"
                id="max"
                name="max"
                min="0"
                className="input-field"
                placeholder="10"
                value={formData.experience.max}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading || formData.skills.length === 0}
              className="btn-primary flex-1"
            >
              {loading ? 'Creating...' : 'Create Job'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default CreateJob;
