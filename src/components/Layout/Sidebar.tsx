import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Monitor, 
  AlertTriangle, 
  Globe, 
  Bell, 
  Settings, 
  BarChart3,
  Plus,
  TrendingUp,
  FileText,
  Activity,
  TestTube
} from 'lucide-react';
import clsx from 'clsx';

const navigation = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Monitors', href: '/monitors', icon: Monitor },
  { name: 'Incidents', href: '/incidents', icon: AlertTriangle },
  { name: 'Status Pages', href: '/status-pages', icon: Globe },
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Real-Time', href: '/realtime', icon: Activity },
  { name: 'Analytics', href: '/analytics', icon: TrendingUp },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'API Testing', href: '/testing', icon: TestTube },
  { name: 'Settings', href: '/settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
      <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-gray-200">
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={clsx(
                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors',
                    isActive
                      ? 'bg-primary-100 text-primary-900'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <item.icon
                    className={clsx(
                      'mr-3 h-5 w-5 flex-shrink-0',
                      isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                    )}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
        
        {/* Quick Actions */}
        <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
          <Link
            to="/monitors/new"
            className="flex-1 flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Monitor
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;