import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const themes = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ] as const;

  const currentTheme = themes.find(t => t.value === theme);
  const Icon = currentTheme?.icon || Sun;

  return (
    <div className="relative group">
      <button className="p-2 text-gray-400 hover:text-gray-500 transition-colors">
        <Icon className="h-5 w-5" />
      </button>
      
      <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        {themes.map((themeOption) => {
          const ThemeIcon = themeOption.icon;
          return (
            <button
              key={themeOption.value}
              onClick={() => setTheme(themeOption.value as 'light' | 'dark' | 'system')}
              className={`w-full flex items-center px-3 py-2 text-sm transition-colors ${
                theme === themeOption.value
                  ? 'bg-primary-100 text-primary-900'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ThemeIcon className="h-4 w-4 mr-2" />
              {themeOption.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeToggle;
