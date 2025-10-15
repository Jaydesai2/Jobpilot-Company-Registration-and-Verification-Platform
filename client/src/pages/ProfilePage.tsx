import React from 'react';
import { Building2, MapPin, Phone, Mail, Globe, Calendar } from 'lucide-react';

const ProfilePage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900">
              Company Profile
            </h1>
            <p className="text-secondary-600 mt-1">
              View and manage your company information
            </p>
          </div>
          <button className="btn btn-primary">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Company Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-secondary-900">
                Company Information
              </h3>
            </div>
            <div className="card-body space-y-6">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Building2 className="h-8 w-8 text-primary-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-secondary-900">
                    Acme Corporation
                  </h4>
                  <p className="text-secondary-600">
                    Technology • 201-500 employees • Founded 2015
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Company Type</label>
                  <p className="text-secondary-900">Corporation</p>
                </div>
                <div>
                  <label className="form-label">Registration Number</label>
                  <p className="text-secondary-900">REG-2024-001234</p>
                </div>
                <div>
                  <label className="form-label">Tax ID</label>
                  <p className="text-secondary-900">TAX-123456789</p>
                </div>
                <div>
                  <label className="form-label">Industry</label>
                  <p className="text-secondary-900">Technology</p>
                </div>
              </div>

              <div>
                <label className="form-label">Description</label>
                <p className="text-secondary-900">
                  Acme Corporation is a leading technology company specializing in innovative 
                  solutions for modern businesses. We provide cutting-edge software and 
                  services to help companies streamline their operations and achieve their goals.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-secondary-900">
                Contact Information
              </h3>
            </div>
            <div className="card-body space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-secondary-400" />
                <div>
                  <p className="text-sm font-medium text-secondary-900">
                    123 Business Street
                  </p>
                  <p className="text-sm text-secondary-600">
                    San Francisco, CA 94105
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-secondary-400" />
                <div>
                  <p className="text-sm font-medium text-secondary-900">
                    +1 (555) 123-4567
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-secondary-400" />
                <div>
                  <p className="text-sm font-medium text-secondary-900">
                    contact@acme.com
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Globe className="h-5 w-5 text-secondary-400" />
                <div>
                  <p className="text-sm font-medium text-secondary-900">
                    www.acme.com
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-secondary-400" />
                <div>
                  <p className="text-sm font-medium text-secondary-900">
                    Founded 2015
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card mt-6">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-secondary-900">
                Verification Status
              </h3>
            </div>
            <div className="card-body">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600">Business License</span>
                  <span className="badge badge-success">Verified</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600">Tax Certificate</span>
                  <span className="badge badge-success">Verified</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600">Insurance</span>
                  <span className="badge badge-warning">Pending</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600">Banking Info</span>
                  <span className="badge badge-success">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
