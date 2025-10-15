import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, ArrowLeft, Link as LinkIcon } from 'lucide-react';
import toast from 'react-hot-toast';

interface FoundingInfoData {
  organizationType: string;
  industryTypes: string;
  officialCareersLink: string;
  companyVision: string;
}

const FoundingInfoStep: React.FC = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FoundingInfoData>();

  const onSubmit = (data: FoundingInfoData) => {
    console.log('Founding Info:', data);
    toast.success('Founding information saved!');
    navigate('/account-setup/social-links');
  };

  const organizationTypes = [
    'Private Limited',
    'Public Limited',
    'Partnership',
    'LLP',
    'Sole Proprietorship',
    'Non-Profit',
  ];

  const industryTypes = [
    'Fintech',
    'Engineering',
    'Software & IT',
    'Edtech',
    'Oil & Gas',
    'Other',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Progress */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Setup Progress</span>
              <span className="text-sm font-medium text-gray-900">25% Completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-8">
            <div className="flex items-center space-x-2 text-gray-400">
              <span className="text-sm font-medium">Company Info</span>
            </div>
            <div className="flex items-center space-x-2 text-blue-600 border-b-2 border-blue-600 pb-2">
              <span className="text-sm font-medium">Founding Info</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <span className="text-sm font-medium">Social Media</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <span className="text-sm font-medium">Preview</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Organization Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Organization Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Organization Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Organization Type
                </label>
                <select
                  {...register('organizationType', { required: 'Organization type is required' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select...</option>
                  {organizationTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.organizationType && (
                  <p className="text-red-500 text-sm mt-1">{errors.organizationType.message}</p>
                )}
              </div>

              {/* Industry Types */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Industry Types
                </label>
                <select
                  {...register('industryTypes', { required: 'Industry type is required' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select...</option>
                  {industryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.industryTypes && (
                  <p className="text-red-500 text-sm mt-1">{errors.industryTypes.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Company Links</h2>
            
            <div className="space-y-6">
              {/* Official Careers Link */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Official Careers Link
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LinkIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register('officialCareersLink', { 
                      required: 'Careers link is required',
                      pattern: {
                        value: /^https?:\/\/.+/,
                        message: 'Please enter a valid URL'
                      }
                    })}
                    type="url"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://yourcompany.com/careers"
                  />
                </div>
                {errors.officialCareersLink && (
                  <p className="text-red-500 text-sm mt-1">{errors.officialCareersLink.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Company Vision */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Company Vision</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Vision
              </label>
              <textarea
                {...register('companyVision', { required: 'Company vision is required' })}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tell us about your company vision..."
              />
              {errors.companyVision && (
                <p className="text-red-500 text-sm mt-1">{errors.companyVision.message}</p>
              )}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => navigate('/account-setup/company-info')}
              className="flex items-center px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </button>
            
            <button
              type="submit"
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FoundingInfoStep;