'use client';

import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="flex justify-between items-center px-8 py-6 border-b border-gray-300 dark:border-gray-700">
      <h1 className="text-2xl font-bold">Toggle</h1>

      <div className="flex space-x-8 items-center">

        <label className="flex items-center cursor-pointer select-none">
          <span className="mr-2">Theme</span>
          <input
            type="checkbox"
            className="hidden"
            checked={theme === 'dark'}
            onChange={toggleTheme}
            id="theme-toggle"
          />
          <div className="w-11 h-6 bg-gray-300 rounded-full relative dark:bg-gray-600 transition-colors">
            <div
              className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-md transition-transform ${
                theme === 'dark' ? 'translate-x-5' : ''
              }`}
            ></div>
          </div>
        </label>

        
        <label className="flex items-center cursor-pointer select-none">
          <span className="mr-2">Language ({language.toUpperCase()})</span>
          <input
            type="checkbox"
            className="hidden"
            checked={language === 'id'}
            onChange={toggleLanguage}
            id="language-toggle"
          />
          <div className="w-11 h-6 bg-gray-300 rounded-full relative dark:bg-gray-600 transition-colors">
            <div
              className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-md transition-transform ${
                language === 'id' ? 'translate-x-5' : ''
              }`}
            ></div>
          </div>
        </label>

      </div>
    </header>
  );
};

export default Header;
