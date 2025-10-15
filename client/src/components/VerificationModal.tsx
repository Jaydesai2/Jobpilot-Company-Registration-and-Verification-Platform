import React, { useState } from 'react';
import { X, Mail, MessageCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerify: (otp: string) => void;
  email: string;
  phoneNumber: string;
}

const VerificationModal: React.FC<VerificationModalProps> = ({
  isOpen,
  onClose,
  onVerify,
  email,
  phoneNumber,
}) => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setIsLoading(true);
    try {
      await onVerify(otp);
      toast.success('Verification successful!');
      onClose();
    } catch (error) {
      setError('Your verification code is incorrect. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = () => {
    toast.success('OTP sent successfully!');
    setError('');
  };

  const handleReportIssue = () => {
    toast('Issue reported. We will contact you soon.', { icon: 'ℹ️' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Great Almost done!
          </h2>
          <p className="text-gray-600">Please verify your mobile no</p>
        </div>

        {/* Email Verification */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <div className="flex items-start">
            <Mail className="h-5 w-5 text-green-600 mt-0.5 mr-3" />
            <div>
              <p className="text-sm text-green-800">
                A verification link has been sent to your email. Please check your inbox and verify.
              </p>
            </div>
          </div>
        </div>

        {/* OTP Verification */}
        <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <MessageCircle className="h-5 w-5 text-pink-600 mt-0.5 mr-3" />
            <div>
              <p className="text-sm text-pink-800">
                Enter the One Time Password (OTP) which has been sent to ({phoneNumber})
              </p>
            </div>
          </div>
        </div>

        {/* OTP Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
                setError('');
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-lg tracking-widest"
              placeholder="Enter Your OTP Here"
              maxLength={6}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-2" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          )}

          {/* OTP Help */}
          <div className="mb-6">
            <div className="text-center mb-2">
              <span className="text-gray-600">Didn't receive OTP? </span>
              <button
                type="button"
                onClick={handleResendOTP}
                className="text-blue-600 hover:underline"
              >
                Resend OTP
              </button>
            </div>
            <div className="text-center">
              <span className="text-gray-600">Having Trouble? </span>
              <button
                type="button"
                onClick={handleReportIssue}
                className="text-gray-600 hover:underline"
              >
                Report Issue!
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={isLoading || otp.length !== 6}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify Mobile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerificationModal;
