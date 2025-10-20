'use client';

import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <footer className="border-t border-gray-300 dark:border-gray-700 py-4 px-8 text-center text-sm text-gray-600 dark:text-gray-400">
      <p>
        Current Theme: <strong>{theme}</strong>
      </p>
      <p>
        Current Language: <strong>{language.toUpperCase()}</strong>
      </p>
    </footer>
  );
};

export default Footer;
