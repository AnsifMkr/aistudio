import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import AIInterface from './components/AIInterface';
import { UserProvider } from './contexts/UserContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
          <AIInterface />
        </div>
      </UserProvider>
    </ThemeProvider>
  );
};

export default App;