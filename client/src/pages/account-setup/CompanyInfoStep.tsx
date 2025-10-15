import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Upload, ArrowRight, ArrowLeft, X, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface CompanyInfoData {
  companyName: string;
  aboutUs: string;
  logo: File | null;
  bannerImage: File | null;
}

const CompanyInfoStep: React.FC = () => {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CompanyInfoData>();

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue('logo', file);
      const reader = new FileReader();
      reader.onload = () => {
        setLogoPreview(reader.result as string);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue('bannerImage', file);
      const reader = new FileReader();
      reader.onload = () => {
        setBannerPreview(reader.result as string);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoPreview(null);
    setValue('logo', null);
  };

  const removeBanner = () => {
    setBannerPreview(null);
    setValue('bannerImage', null);
  };

  const onSubmit = (data: CompanyInfoData) => {
    console.log('Company Info:', data);
    toast.success('Company information saved!');
    navigate('/account-setup/founding-info');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Banner */}
      {showSuccess && (
        <div className="bg-green-50 border-l-4 border-green-400 p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <p className="text-green-700 font-medium">File uploaded successfully!</p>
          </div>
        </div>
      )}

      {/* Header with Progress */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Setup Progress</span>
              <span className="text-sm font-medium text-gray-900">0% Completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '0%' }}></div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-8">
            <div className="flex items-center space-x-2 text-blue-600 border-b-2 border-blue-600 pb-2">
              <span className="text-sm font-medium">Company Info</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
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
          {/* Logo & Banner Image Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Logo & Banner Image</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Upload Logo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Logo
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  {logoPreview ? (
                    <div className="space-y-3">
                      <div className="relative inline-block">
                        <img
                          src={logoPreview}
                          alt="Logo preview"
                          className="w-20 h-20 object-cover rounded-lg mx-auto"
                        />
                        <button
                          type="button"
                          onClick={removeLogo}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-600">Logo uploaded</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-sm text-gray-600">
                          <span className="text-blue-600 cursor-pointer" onClick={() => document.getElementById('logo-upload')?.click()}>
                            Browse photo
                          </span>{' '}
                          to drop here
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          A photo larger than 300x300 pixels work best. Max 5 MB.
                        </p>
                      </div>
                    </div>
                  )}
                  <input
                    id="logo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Upload Banner */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Banner Image
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  {bannerPreview ? (
                    <div className="space-y-3">
                      <div className="relative inline-block">
                        <img
                          src={bannerPreview}
                          alt="Banner preview"
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={removeBanner}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-600">Banner uploaded</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-sm text-gray-600">
                          <span className="text-blue-600 cursor-pointer" onClick={() => document.getElementById('banner-upload')?.click()}>
                            Browse photo
                          </span>{' '}
                          to drop here
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          A photo larger than 1000x300 pixels work best. Max 5 MB.
                        </p>
                      </div>
                    </div>
                  )}
                  <input
                    id="banner-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleBannerUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Company Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Company Information</h2>
            
            <div className="space-y-6">
              {/* Company Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company name
                </label>
                <input
                  {...register('companyName', { required: 'Company name is required' })}
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your company name"
                />
                {errors.companyName && (
                  <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>
                )}
              </div>

              {/* About Us */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  About Us
                </label>
                <textarea
                  {...register('aboutUs', { required: 'About us is required' })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Write down about your company here. Let the candidate know who we are..."
                />
                {errors.aboutUs && (
                  <p className="text-red-500 text-sm mt-1">{errors.aboutUs.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex items-center px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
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

export default CompanyInfoStep;