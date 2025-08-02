import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import RegisterForm from '../../components/forms/RegisterForm';

const Register = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  
  // Redirect to intended page or dashboard if already authenticated
  if (isAuthenticated) {
    const from = location.state?.from?.pathname || '/search-results';
    return <Navigate to={from} replace />;
  }

  const handleRegisterSuccess = () => {
    // Navigation will be handled by the redirect above
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Join us today! Please fill in your information.
          </p>
        </div>
        
        <div className="bg-black py-8 px-6 shadow rounded-lg">
          <RegisterForm onSuccess={handleRegisterSuccess} />
        </div>
      </div>
    </div>
  );
};

export default Register;