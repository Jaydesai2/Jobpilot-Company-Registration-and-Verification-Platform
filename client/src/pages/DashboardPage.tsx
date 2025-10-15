import React from 'react';
import { Building2, Users, FileText, CheckCircle, AlertCircle, Bell, ArrowRight, Clock, User } from 'lucide-react';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Company Name */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">Bluestock Fintech</span>
          </div>
          
          {/* Right Side - Notifications and User */}
          <div className="flex items-center space-x-4">
            <Bell className="h-5 w-5 text-gray-600" />
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-700 font-medium text-sm">JD</span>
              </div>
              <span className="text-gray-900 font-medium">John Doe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">

        {/* Top Row - Three Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Completion Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Profile Completion</h3>
                <p className="text-3xl font-bold text-gray-900">65%</p>
                <p className="text-sm text-gray-500 mt-1">Keep going to complete your profile</p>
              </div>
              <FileText className="h-8 w-8 text-gray-400" />
            </div>
          </div>

          {/* Verification Status Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Verification Status</h3>
                <p className="text-3xl font-bold text-gray-900">1/2</p>
                <p className="text-sm text-gray-500 mt-1">Email verified, mobile pending</p>
              </div>
              <CheckCircle className="h-8 w-8 text-gray-400" />
            </div>
          </div>

          {/* Company Name Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Company Name</h3>
                <p className="text-lg font-bold text-gray-900">Tech Solutions Inc.</p>
              </div>
              <Building2 className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Bottom Row - Two Larger Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Verification Status Detail Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Verification Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Email:</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Verified
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">Mobile:</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                  <Clock className="h-4 w-4 mr-1" />
                  Pending
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-4">Complete all verifications to unlock full platform access</p>
          </div>

          {/* Complete Profile Card */}
          <div className="bg-white rounded-lg shadow-sm border-2 border-orange-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Complete Your Profile</h3>
            
            {/* Progress Section */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Progress</span>
                <span className="text-sm font-medium text-gray-900">65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            {/* Missing Information */}
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-700 mb-2">Missing information:</p>
              <ul className="space-y-1">
                <li className="flex items-center text-sm text-gray-600">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Company Logo
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Banner Image
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Social Links
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center">
              Complete Profile
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
