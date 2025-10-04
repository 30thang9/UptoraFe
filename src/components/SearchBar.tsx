import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Monitor, AlertTriangle, Globe, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SearchResult {
  id: string;
  type: 'monitor' | 'incident' | 'status-page' | 'notification';
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
}

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Mock search results - in real app this would come from API
  const mockResults: SearchResult[] = React.useMemo(() => [
    {
      id: '1',
      type: 'monitor',
      title: 'API Server',
      description: 'HTTP monitor for main API endpoint',
      url: '/monitors/1',
      icon: <Monitor className="h-4 w-4" />,
    },
    {
      id: '2',
      type: 'monitor',
      title: 'Database',
      description: 'Ping monitor for database server',
      url: '/monitors/2',
      icon: <Monitor className="h-4 w-4" />,
    },
    {
      id: '3',
      type: 'incident',
      title: 'API Server Down',
      description: 'Incident reported 2 hours ago',
      url: '/incidents/3',
      icon: <AlertTriangle className="h-4 w-4" />,
    },
    {
      id: '4',
      type: 'status-page',
      title: 'Main Status Page',
      description: 'Public status page for all services',
      url: '/status-pages/4',
      icon: <Globe className="h-4 w-4" />,
    },
    {
      id: '5',
      type: 'notification',
      title: 'Email Alerts',
      description: 'Email notification channel',
      url: '/notifications/5',
      icon: <Bell className="h-4 w-4" />,
    },
  ], []);

  useEffect(() => {
    if (query.trim()) {
      const filteredResults = mockResults.filter(result =>
        result.title.toLowerCase().includes(query.toLowerCase()) ||
        result.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filteredResults);
      setIsOpen(true);
      setSelectedIndex(-1);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query, mockResults]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < results.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < results.length) {
          handleResultClick(results[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setQuery('');
        break;
    }
  };

  const handleResultClick = (result: SearchResult) => {
    navigate(result.url);
    setIsOpen(false);
    setQuery('');
  };

  const getTypeColor = (type: SearchResult['type']) => {
    switch (type) {
      case 'monitor':
        return 'text-blue-600 bg-blue-100';
      case 'incident':
        return 'text-red-600 bg-red-100';
      case 'status-page':
        return 'text-green-600 bg-green-100';
      case 'notification':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeLabel = (type: SearchResult['type']) => {
    switch (type) {
      case 'monitor':
        return 'Monitor';
      case 'incident':
        return 'Incident';
      case 'status-page':
        return 'Status Page';
      case 'notification':
        return 'Notification';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="relative" ref={searchRef}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && setIsOpen(true)}
          className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          placeholder="Search monitors, incidents, status pages..."
        />
        {query && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute z-50 mt-1 w-full bg-white shadow-lg max-h-96 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          {results.map((result, index) => (
            <div
              key={result.id}
              onClick={() => handleResultClick(result)}
              className={`cursor-pointer select-none relative py-3 px-4 ${
                index === selectedIndex
                  ? 'bg-primary-50 text-primary-900'
                  : 'text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {result.icon}
                </div>
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium truncate">
                      {result.title}
                    </p>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(result.type)}`}>
                      {getTypeLabel(result.type)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {result.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isOpen && query.trim() && results.length === 0 && (
        <div className="absolute z-50 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
          <div className="px-4 py-3 text-sm text-gray-500 text-center">
            No results found for "{query}"
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
