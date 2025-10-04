import React from 'react';
import HealthCheck from '../components/HealthCheck';

const TestPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Uptora Frontend</h1>
          <p className="mt-2 text-sm text-gray-600">
            Frontend application is running successfully!
          </p>
        </div>
        
        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Status Check</h2>
          <div className="space-y-2">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">React Application Loaded</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">TypeScript Compilation</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Tailwind CSS Styling</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">React Router Setup</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Available Pages</h2>
          <div className="space-y-2">
            <a href="/login" className="block text-sm text-primary-600 hover:text-primary-500">
              → Login Page
            </a>
            <a href="/register" className="block text-sm text-primary-600 hover:text-primary-500">
              → Register Page
            </a>
            <a href="/" className="block text-sm text-primary-600 hover:text-primary-500">
              → Dashboard (Protected)
            </a>
            <a href="/monitors" className="block text-sm text-primary-600 hover:text-primary-500">
              → Monitors (Protected)
            </a>
            <a href="/incidents" className="block text-sm text-primary-600 hover:text-primary-500">
              → Incidents (Protected)
            </a>
            <a href="/status-pages" className="block text-sm text-primary-600 hover:text-primary-500">
              → Status Pages (Protected)
            </a>
            <a href="/notifications" className="block text-sm text-primary-600 hover:text-primary-500">
              → Notifications (Protected)
            </a>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Backend Integration</h2>
          <div className="space-y-2">
            <div className="text-sm text-gray-600">
              <strong>API Base URL:</strong> {import.meta.env.VITE_API_BASE_URL || 'http://localhost:5082/api'}
            </div>
            <div className="flex items-center space-x-2">
              <strong className="text-sm text-gray-600">Status:</strong>
              <HealthCheck />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
