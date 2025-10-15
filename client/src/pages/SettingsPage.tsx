import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Search, Building, Lightbulb, Globe, Settings as SettingsIcon, Upload, Save } from 'lucide-react';
import toast from 'react-hot-toast';

interface SettingsFormData {
  companyName: string;
  aboutUs: string;
  logo: File | null;
  bannerImage: File | null;
}

const SettingsPage: React.FC = () => {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('company-info');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SettingsFormData>();

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue('logo', file);
      const reader = new FileReader();
      reader.onload = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue('bannerImage', file);
      const reader = new FileReader();
      reader.onload = () => setBannerPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: SettingsFormData) => {
    console.log('Settings data:', data);
    toast.success('Settings saved successfully!');
  };

  const tabs = [
    { id: 'company-info', label: 'Company info', icon: Search },
    { id: 'founding-info', label: 'Founding Info', icon: Lightbulb },
    { id: 'social-media', label: 'Social Media Profile', icon: Globe },
    { id: 'account-setting', label: 'Account Setting', icon: SettingsIcon },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </div>

      {/* Settings Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Tab Content */}
            {activeTab === 'company-info' && (
              <div className="p-6">
                <div className="space-y-6">
                  {/* Logo & Banner Image */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Logo & Banner Image</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Upload Logo */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Upload Logo
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                          {logoPreview ? (
                            <div className="space-y-2">
                              <img
                                src={logoPreview}
                                alt="Logo preview"
                                className="w-24 h-24 object-cover rounded-lg mx-auto"
                              />
                              <div className="flex justify-center space-x-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setLogoPreview(null);
                                    setValue('logo', null);
                                  }}
                                  className="text-red-600 text-sm hover:underline"
                                >
                                  Remove
                                </button>
                                <button
                                  type="button"
                                  onClick={() => document.getElementById('logo-upload')?.click()}
                                  className="text-blue-600 text-sm hover:underline"
                                >
                                  Replace
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                              <p className="text-sm text-gray-600">
                                <span className="text-blue-600 cursor-pointer" onClick={() => document.getElementById('logo-upload')?.click()}>
                                  Browse photo
                                </span>{' '}
                                or drop here
                              </p>
                              <p className="text-xs text-gray-500">
                                A photo larger than 400 pixels work best. Max photo size 5 MB.
                              </p>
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

                      {/* Banner Image */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Banner Image
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                          {bannerPreview ? (
                            <div className="space-y-2">
                              <img
                                src={bannerPreview}
                                alt="Banner preview"
                                className="w-full h-24 object-cover rounded-lg"
                              />
                              <div className="flex justify-center space-x-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setBannerPreview(null);
                                    setValue('bannerImage', null);
                                  }}
                                  className="text-red-600 text-sm hover:underline"
                                >
                                  Remove
                                </button>
                                <button
                                  type="button"
                                  onClick={() => document.getElementById('banner-upload')?.click()}
                                  className="text-blue-600 text-sm hover:underline"
                                >
                                  Replace
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                              <p className="text-sm text-gray-600">
                                <span className="text-blue-600 cursor-pointer" onClick={() => document.getElementById('banner-upload')?.click()}>
                                  Browse photo
                                </span>{' '}
                                or drop here
                              </p>
                              <p className="text-xs text-gray-500">
                                Banner images optical dimension 1520x400. Supported format JPEG, PNG. Max photo size 5 MB.
                              </p>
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

                  {/* Company Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company name
                    </label>
                    <input
                      {...register('companyName', {
                        required: 'Company name is required',
                      })}
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter company name"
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
                      {...register('aboutUs', {
                        required: 'About us is required',
                      })}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Write down about your company here. Let the candidate know who we are..."
                    />
                    {errors.aboutUs && (
                      <p className="text-red-500 text-sm mt-1">{errors.aboutUs.message}</p>
                    )}
                    
                    {/* Rich Text Editor Toolbar */}
                    <div className="mt-2 flex space-x-2">
                      {['B', 'I', 'U', 'S'].map((format) => (
                        <button
                          key={format}
                          type="button"
                          className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 text-sm font-medium"
                        >
                          {format}
                        </button>
                      ))}
                      <button
                        type="button"
                        className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 text-sm"
                      >
                        🔗
                      </button>
                      <button
                        type="button"
                        className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 text-sm"
                      >
                        •
                      </button>
                      <button
                        type="button"
                        className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 text-sm"
                      >
                        1.
                      </button>
                    </div>
                  </div>

                  {/* Save Button */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      onClick={handleSubmit(onSubmit)}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center"
                    >
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'founding-info' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Founding Info Settings</h3>
                <p className="text-gray-600">Founding information settings will be implemented here.</p>
              </div>
            )}

            {activeTab === 'social-media' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Social Media Profile Settings</h3>
                <p className="text-gray-600">Social media profile settings will be implemented here.</p>
              </div>
            )}

            {activeTab === 'account-setting' && (
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Account Settings</h3>
                <p className="text-gray-600">Account settings will be implemented here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
