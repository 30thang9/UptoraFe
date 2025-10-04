import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { 
  Play, 
  CheckCircle, 
  XCircle, 
  Clock,
  Code,
  Settings,
  Copy,
  Trash2,
  Plus
} from 'lucide-react';
import Breadcrumb from '../../components/Breadcrumb';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';
import { type ApiResponse } from '../../types';

interface APITest {
  id: string;
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  url: string;
  headers: Record<string, string>;
  body?: string;
  expectedStatus: number;
  expectedResponse?: string;
  timeout: number;
  isEnabled: boolean;
  lastRun?: string;
  lastResult?: 'success' | 'failure' | 'timeout';
  averageResponseTime?: number;
  successRate?: number;
  createdAt: string;
  updatedAt: string;
}

interface TestResult {
  id: string;
  testId: string;
  status: 'success' | 'failure' | 'timeout' | 'error';
  responseTime: number;
  statusCode: number;
  responseBody: string;
  error?: string;
  timestamp: string;
  lastResult?: 'success' | 'failure' | 'timeout' | 'error';
}

const APITestingPage: React.FC = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isRunningModalOpen, setIsRunningModalOpen] = useState(false);
  const [editingTest, setEditingTest] = useState<Partial<APITest>>({});
  const [runningTests, setRunningTests] = useState<string[]>([]);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [selectedTest, setSelectedTest] = useState<APITest | null>(null);

  const { data: testsData, isLoading } = useQuery({
    queryKey: ['api-tests'],
    queryFn: () => Promise.resolve({
      data: [
        {
          id: '1',
          name: 'Health Check',
          method: 'GET',
          url: '/health',
          headers: {},
          expectedStatus: 200,
          timeout: 5000,
          isEnabled: true,
          lastRun: '2024-01-31T10:30:00Z',
          lastResult: 'success',
          averageResponseTime: 45,
          successRate: 100,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-31T10:30:00Z',
        },
        {
          id: '2',
          name: 'Monitor List',
          method: 'GET',
          url: '/monitors',
          headers: { 'Authorization': 'Bearer token' },
          expectedStatus: 200,
          timeout: 10000,
          isEnabled: true,
          lastRun: '2024-01-31T10:25:00Z',
          lastResult: 'success',
          averageResponseTime: 120,
          successRate: 98,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-31T10:25:00Z',
        },
        {
          id: '3',
          name: 'Create Monitor',
          method: 'POST',
          url: '/monitors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: 'Test Monitor', type: 'Http', target: 'https://example.com' }),
          expectedStatus: 201,
          timeout: 15000,
          isEnabled: false,
          lastRun: '2024-01-30T15:20:00Z',
          lastResult: 'failure',
          averageResponseTime: 2500,
          successRate: 75,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-30T15:20:00Z',
        },
      ],
    }),
  });

  const runTestMutation = useMutation({
    mutationFn: async (testId: string) => {
      const test = testsData?.data.find(t => t.id === testId);
      if (!test) throw new Error('Test not found');

      const startTime = Date.now();
      try {
        const response = await fetch(test.url, {
          method: test.method,
          headers: test.headers as Record<string, string>,
          body: test.body as string,
        });
        const responseTime = Date.now() - startTime;
        const responseBody = await response.text();

        const result: TestResult = {
          id: `${testId}-${Date.now()}`,
          testId,
          status: response.status === test.expectedStatus ? 'success' : 'failure',
          responseTime,
          statusCode: response.status,
          responseBody,
          timestamp: new Date().toISOString(),
        };

        setTestResults(prev => [result, ...prev.slice(0, 99)] as TestResult[]); // Keep last 100 results
        return result;
      } catch (error) {
        const responseTime = Date.now() - startTime;
        const result: TestResult = {
          id: `${testId}-${Date.now()}`,
          testId,
          status: 'error',
          responseTime,
          statusCode: 0,
          responseBody: '',
          error: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date().toISOString(),
        };

        setTestResults(prev => [result, ...prev.slice(0, 99)] as TestResult[]);
        return result;
      }
    },
    onSuccess: (result) => {
      if (result.status === 'success') {
        toast.success('Test passed successfully');
      } else {
        toast.error('Test failed');
      }
    },
    onError: () => {
      toast.error('Test execution failed');
    },
  });

  const breadcrumbItems = [
    { label: 'API Testing', current: true },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failure':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'timeout':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      success: { label: 'Success', className: 'bg-green-100 text-green-800' },
      failure: { label: 'Failure', className: 'bg-red-100 text-red-800' },
      timeout: { label: 'Timeout', className: 'bg-yellow-100 text-yellow-800' },
      error: { label: 'Error', className: 'bg-red-100 text-red-800' },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.error;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
        {getStatusIcon(status)}
        <span className="ml-1">{config.label}</span>
      </span>
    );
  };

  const handleRunTest = async (testId: string) => {
    setRunningTests(prev => [...prev, testId]);
    try {
      await runTestMutation.mutateAsync(testId);
    } finally {
      setRunningTests(prev => prev.filter(id => id !== testId));
    }
  };

  const handleRunAllTests = async () => {
    const enabledTests = testsData?.data.filter(test => test.isEnabled) || [];
    setRunningTests(enabledTests.map(test => test.id));
    setIsRunningModalOpen(true);

    try {
      for (const test of enabledTests) {
        await runTestMutation.mutateAsync(test.id);
        await new Promise(resolve => setTimeout(resolve, 1000)); // 1 second delay between tests
      }
    } finally {
      setRunningTests([]);
      setIsRunningModalOpen(false);
    }
  };

  const handleCreateTest = () => {
    setEditingTest({
      name: '',
      method: 'GET',
      url: '',
      headers: {},
      expectedStatus: 200,
      timeout: 5000,
      isEnabled: true,
    });
    setIsCreateModalOpen(true);
  };

  const handleEditTest = (test: APITest) => {
    setSelectedTest(test as APITest);
    setEditingTest(test);
    setIsEditModalOpen(true);
  };

  const handleSaveTest = () => {
    // TODO: Implement save functionality
    console.log('Saving test:', editingTest);
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setEditingTest({});
    setSelectedTest(null as unknown as APITest);
  };

  const handleDeleteTest = (testId: string) => {
    if (window.confirm('Are you sure you want to delete this test?')) {
      // TODO: Implement delete functionality
      console.log('Deleting test:', testId);
    }
  };

  const handleCopyTest = (test: APITest) => {
    setEditingTest({
      ...test,
      name: `${test.name} (Copy)`,
      id: undefined,
    });
    setIsCreateModalOpen(true);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const tests = (testsData as unknown as ApiResponse<APITest[]>)?.data || [];

  return (
    <div className="space-y-6">
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <Breadcrumb items={breadcrumbItems} />
          <h1 className="mt-2 text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            API Testing
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Test and validate API endpoints
          </p>
        </div>
        <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
          <button
            onClick={handleRunAllTests}
            disabled={runningTests.length > 0}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
          >
            <Play className="h-4 w-4 mr-2" />
            Run All Tests
          </button>
          <button
            onClick={handleCreateTest}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Test
          </button>
        </div>
      </div>

      {/* Test Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Code className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Tests</dt>
                  <dd className="text-lg font-medium text-gray-900">{tests.length}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-green-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Passing</dt>
                  <dd className="text-lg font-medium text-green-600">
                    {tests.filter(t => t.lastResult === 'success' as unknown as TestResult['lastResult']).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <XCircle className="h-6 w-6 text-red-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Failing</dt>
                  <dd className="text-lg font-medium text-red-600">
                    {tests.filter(t => t.lastResult === 'failure' || t.lastResult === 'error' as unknown as TestResult['lastResult']).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="h-6 w-6 text-blue-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Avg Response</dt>
                  <dd className="text-lg font-medium text-blue-600">
                    {Math.round(tests.reduce((acc: number, t: APITest & { averageResponseTime: number | undefined }) => acc + (t.averageResponseTime || 0), 0) as unknown as number / tests.length)}ms
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tests List */}
      {tests.length === 0 ? (
        <EmptyState
          icon={Code}
          title="No API tests found"
          description="Create your first API test to get started."
          action={{
            label: 'Create Test',
            onClick: handleCreateTest,
          }}
        />
      ) : (
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">API Tests</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {tests.map((test: APITest & { id: string }) => (
              <div key={test.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        test.isEnabled ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        <Code className={`h-5 w-5 ${test.isEnabled ? 'text-green-600' : 'text-gray-400'}`} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-medium text-gray-900">{test.name}</h4>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          test.method === 'GET' ? 'bg-blue-100 text-blue-800' :
                          test.method === 'POST' ? 'bg-green-100 text-green-800' :
                          test.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                          test.method === 'DELETE' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {test.method}
                        </span>
                        {test.lastResult && getStatusBadge(test.lastResult)}
                      </div>
                      <p className="text-sm text-gray-500 truncate">{test.url}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500">
                          Expected: {test.expectedStatus}
                        </span>
                        {test.averageResponseTime && (
                          <span className="text-xs text-gray-500">
                            Avg: {test.averageResponseTime}ms
                          </span>
                        )}
                        {test.successRate && (
                          <span className="text-xs text-gray-500">
                            Success: {test.successRate}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleRunTest(test.id)}
                      disabled={runningTests.includes(test.id)}
                      className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                    >
                      {runningTests.includes(test.id) ? (
                        <Clock className="h-4 w-4 animate-spin" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      onClick={() => handleEditTest(test as APITest)}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      <Settings className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleCopyTest(test as APITest)}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteTest(test.id)}
                      className="p-2 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Running Tests Modal */}
      <Modal
        isOpen={isRunningModalOpen}
        onClose={() => setIsRunningModalOpen(false)}
        title="Running Tests"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Running {runningTests.length} tests...
          </p>
          <div className="space-y-2">
            {runningTests.map((testId) => {
              const test = tests.find(t => t.id === testId) as APITest & { id: string };
              return (
                <div key={testId} className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 animate-spin text-blue-500" />
                  <span className="text-sm text-gray-900">{test?.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Modal>

      {/* Create/Edit Test Modal */}
      <Modal
        isOpen={isCreateModalOpen || isEditModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setIsEditModalOpen(false);
          setEditingTest({});
          setSelectedTest(null as unknown as APITest);
        }}
        title={isCreateModalOpen ? 'Create Test' : 'Edit Test'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Test Name
            </label>
            <input
              type="text"
              value={editingTest.name || ''}
              onChange={(e) => setEditingTest(prev => ({ ...prev, name: e.target.value }))}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              placeholder="Enter test name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Method
              </label>
              <select
                value={editingTest.method || 'GET'}
                onChange={(e) => setEditingTest(prev => ({ ...prev, method: e.target.value as 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' }))}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="PATCH">PATCH</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expected Status
              </label>
              <input
                type="number"
                value={editingTest.expectedStatus || 200}
                onChange={(e) => setEditingTest(prev => ({ ...prev, expectedStatus: parseInt(e.target.value) }))}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL
            </label>
            <input
              type="text"
              value={editingTest.url || ''}
              onChange={(e) => setEditingTest(prev => ({ ...prev, url: e.target.value }))}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              placeholder="https://api.example.com/endpoint"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Request Body (JSON)
            </label>
            <textarea
              value={editingTest.body || ''}
              onChange={(e) => setEditingTest(prev => ({ ...prev, body: e.target.value }))}
              rows={4}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm font-mono"
              placeholder='{"key": "value"}'
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isEnabled"
              checked={editingTest.isEnabled || false}
              onChange={(e) => setEditingTest(prev => ({ ...prev, isEnabled: e.target.checked }))}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="isEnabled" className="ml-2 block text-sm text-gray-900">
              Enable this test
            </label>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => {
                setIsCreateModalOpen(false);
                setIsEditModalOpen(false);
                setEditingTest({});
                setSelectedTest(null as unknown as APITest);
              }}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveTest}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Save Test
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default APITestingPage;
