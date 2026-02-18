
import React, { useState, useEffect } from 'react';
import Calculator from './components/Calculator';
import { Sun, Moon } from 'lucide-react';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 transition-colors duration-300 bg-gray-50 dark:bg-zinc-950">
      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 p-3 rounded-full bg-white dark:bg-zinc-800 shadow-lg text-gray-600 dark:text-gray-300 hover:scale-110 active:scale-95 transition-all"
        aria-label="Toggle theme"
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Main Calculator Container */}
      <div className="w-full max-w-sm">
        <Calculator />
        <p className="mt-8 text-center text-xs text-gray-400 dark:text-zinc-600 font-medium tracking-widest uppercase">
          Precision Engineering
        </p>
      </div>
    </div>
  );
};

export default App;
