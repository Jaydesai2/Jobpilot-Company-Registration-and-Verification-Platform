import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, ArrowLeft, X, Linkedin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import toast from 'react-hot-toast';

interface SocialLinksData {
  linkedin: string;
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
}

const SocialLinksStep: React.FC = () => {
  const navigate = useNavigate();
  const [activeLinks, setActiveLinks] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SocialLinksData>();

  const onSubmit = (data: SocialLinksData) => {
    console.log('Social Links:', data);
    toast.success('Social links saved!');
    navigate('/account-setup/contact');
  };

  const socialPlatforms = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: Linkedin,
      placeholder: 'linkedin.com/username',
      color: 'text-blue-600',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: Facebook,
      placeholder: 'facebook.com/username',
      color: 'text-blue-700',
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: Twitter,
      placeholder: 'twitter.com/username',
      color: 'text-blue-400',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: Instagram,
      placeholder: 'instagram.com/username',
      color: 'text-pink-600',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      icon: Youtube,
      placeholder: 'youtube.com/username',
      color: 'text-red-600',
    },
  ];

  const toggleLink = (platformId: string) => {
    setActiveLinks(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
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
              <span className="text-sm font-medium text-gray-900">50% Completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '50%' }}></div>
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
            <div className="flex items-center space-x-2 text-blue-600 border-b-2 border-blue-600 pb-2">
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
          {/* Social Media Links */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Social Media Links</h2>
            
            <div className="space-y-4">
              {socialPlatforms.map((platform) => {
                const IconComponent = platform.icon;
                const isActive = activeLinks.includes(platform.id);
                
                return (
                  <div key={platform.id} className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <IconComponent className={`h-5 w-5 ${platform.color} flex-shrink-0`} />
                      <span className="text-sm font-medium text-gray-700 min-w-0">
                        {platform.name}
                      </span>
                      <div className="flex-1">
                        <input
                          {...register(platform.id as keyof SocialLinksData)}
                          type="url"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder={platform.placeholder}
                          disabled={!isActive}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleLink(platform.id)}
                      className="flex-shrink-0"
                    >
                      {isActive ? (
                        <X className="h-5 w-5 text-red-500 hover:text-red-700" />
                      ) : (
                        <div className="h-5 w-5 border-2 border-gray-300 rounded hover:border-gray-400" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => navigate('/account-setup/founding-info')}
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

export default SocialLinksStep;