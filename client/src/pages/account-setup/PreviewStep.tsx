import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Building2, MapPin, Phone, Mail, Link as LinkIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const PreviewStep: React.FC = () => {
  const navigate = useNavigate();

  const handleComplete = () => {
    toast.success('Company profile completed successfully!');
    navigate('/dashboard');
  };

  const handleEdit = (step: string) => {
    navigate(`/account-setup/${step}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Progress */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Setup Progress</span>
              <span className="text-sm font-medium text-gray-900">100% Completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-8">
            <div className="flex items-center space-x-2 text-gray-400">
              <span className="text-sm font-medium">Company Info</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <span className="text-sm font-medium">Founding Info</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <span className="text-sm font-medium">Social Media</span>
            </div>
            <div className="flex items-center space-x-2 text-blue-600 border-b-2 border-blue-600 pb-2">
              <span className="text-sm font-medium">Preview</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Success Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <h2 className="text-lg font-semibold text-green-800">Profile Complete!</h2>
                <p className="text-green-700">Your company profile has been successfully created.</p>
              </div>
            </div>
          </div>

          {/* Company Preview */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Company Profile Preview</h2>
              <button
                onClick={() => handleEdit('company-info')}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Edit
              </button>
            </div>

            <div className="space-y-6">
              {/* Company Header */}
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Building2 className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">Acme Corporation</h3>
                  <p className="text-gray-600 mt-1">
                    We are a leading technology company specializing in innovative solutions for modern businesses. 
                    Our mission is to revolutionize the way companies operate through cutting-edge technology and exceptional service.
                  </p>
                </div>
              </div>

              {/* Company Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Organization Details</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><span className="font-medium">Type:</span> Private Limited</p>
                    <p><span className="font-medium">Industry:</span> Fintech</p>
                    <p><span className="font-medium">Careers Link:</span> 
                      <a href="#" className="text-blue-600 hover:underline ml-1">https://acme.com/careers</a>
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>123 Business Street, Tech City, TC 12345</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>+880 1234 567890</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      <span>contact@acme.com</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">Social Media Links</h4>
                  <button
                    onClick={() => handleEdit('social-links')}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Edit
                  </button>
                </div>
                <div className="flex space-x-4">
                  <a href="#" className="flex items-center text-blue-600 hover:text-blue-800">
                    <LinkIcon className="h-4 w-4 mr-1" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a href="#" className="flex items-center text-blue-600 hover:text-blue-800">
                    <LinkIcon className="h-4 w-4 mr-1" />
                    <span className="text-sm">Facebook</span>
                  </a>
                  <a href="#" className="flex items-center text-blue-600 hover:text-blue-800">
                    <LinkIcon className="h-4 w-4 mr-1" />
                    <span className="text-sm">Twitter</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              onClick={() => navigate('/account-setup/contact')}
              className="flex items-center px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </button>
            
            <button
              onClick={handleComplete}
              className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Complete Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewStep;
