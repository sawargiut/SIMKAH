import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import MarriageDetailCard from './components/MarriageDetailCard';
import LoginPage from './components/LoginPage';
import ErrorPage from './components/ErrorPage';

type ViewState = 'details' | 'login' | 'error';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('details');

  if (currentView === 'error') {
      return <ErrorPage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onLoginClick={() => setCurrentView('login')} 
        onHomeClick={() => setCurrentView('details')}
      />
      <main className="flex-grow container mx-auto px-2 md:px-4 py-6">
        {currentView === 'details' ? (
          <MarriageDetailCard onDownloadClick={() => setCurrentView('error')} />
        ) : (
          <LoginPage />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;