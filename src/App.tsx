import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout/Layout';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import MonitorsPage from './pages/Monitors/MonitorsPage';
import IncidentsPage from './pages/Incidents/IncidentsPage';
import StatusPagesPage from './pages/StatusPages/StatusPagesPage';
import NotificationsPage from './pages/Notifications/NotificationsPage';
import SettingsPage from './pages/Settings/SettingsPage';
import CreateMonitorPage from './pages/Monitors/CreateMonitorPage';
import CreateNotificationChannelPage from './pages/Notifications/CreateNotificationChannelPage';
import NotificationLogsPage from './pages/Notifications/NotificationLogsPage';
import NotificationTemplatesPage from './pages/Notifications/NotificationTemplatesPage';
import CreateStatusPagePage from './pages/StatusPages/CreateStatusPagePage';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import ReportsPage from './pages/Reports/ReportsPage';
import RealTimePage from './pages/RealTime/RealTimePage';
import APITestingPage from './pages/Testing/APITestingPage';
import TestPage from './pages/TestPage';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <Router>
          <div className="App">
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
            <Routes>
              {/* Public routes */}
              <Route path="/test" element={<TestPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              
              {/* Protected routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<DashboardPage />} />
                <Route path="monitors" element={<MonitorsPage />} />
                <Route path="monitors/new" element={<CreateMonitorPage />} />
                <Route path="incidents" element={<IncidentsPage />} />
                <Route path="status-pages" element={<StatusPagesPage />} />
                <Route path="status-pages/new" element={<CreateStatusPagePage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="notifications/new" element={<CreateNotificationChannelPage />} />
                <Route path="notifications/templates" element={<NotificationTemplatesPage />} />
                <Route path="notifications/logs" element={<NotificationLogsPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="reports" element={<ReportsPage />} />
                <Route path="realtime" element={<RealTimePage />} />
                <Route path="testing" element={<APITestingPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </div>
        </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
