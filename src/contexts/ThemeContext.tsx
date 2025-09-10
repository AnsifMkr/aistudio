import React, { createContext, useContext, useEffect, useState } from 'react';

export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Initialize theme on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('ai-interface-theme') as 'light' | 'dark' | null;
      
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        setTheme(savedTheme);
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
      }
    } catch (error) {
      console.warn('Could not access localStorage for theme preference');
    }
  }, []);

  // Apply theme to document root - FIXED VERSION
  useEffect(() => {
    const root = document.documentElement;
    
    if (theme === 'dark') {
      // Add dark class for dark mode
      root.classList.add('dark');
      console.log('Applied dark mode - HTML class:', root.className);
    } else {
      // Remove dark class for light mode (this is how Tailwind works)
      root.classList.remove('dark');
      console.log('Applied light mode - HTML class:', root.className);
    }
    
  }, [theme]);

  const toggleTheme = () => {
    console.log('Toggle theme called, current theme:', theme);
    const newTheme = theme === 'light' ? 'dark' : 'light';
    console.log('Setting new theme:', newTheme);
    setTheme(newTheme);
    
    try {
      localStorage.setItem('ai-interface-theme', newTheme);
      console.log('Saved to localStorage:', newTheme);
    } catch (error) {
      console.warn('Could not save theme preference');
    }
  };

  const contextValue: ThemeContextType = {
    theme,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};