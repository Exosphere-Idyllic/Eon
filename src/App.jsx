import React, { useState, useContext, useEffect } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import './App.css';

function AppContent() {
  const { user } = useContext(AppContext);
  const [view, setView] = useState('landing');

  // Simple routing security: if user clicks logout, go back to landing page.
  // If user is not logged in but tries to go to dashboard, redirect to login.
  useEffect(() => {
    if (!user && view === 'dashboard') {
      setView('auth-login');
    }
  }, [user, view]);

  const renderView = () => {
    switch (view) {
      case 'landing':
        return <LandingPage setView={setView} />;
      case 'auth-login':
        return <Auth initialMode="login" setView={setView} />;
      case 'auth-register':
        return <Auth initialMode="register" setView={setView} />;
      case 'dashboard':
        return user ? <Dashboard /> : <Auth initialMode="login" setView={setView} />;
      default:
        return <LandingPage setView={setView} />;
    }
  };

  return (
    <>
      <Navbar currentView={view} setView={setView} />
      <div className="main-content-wrapper">
        {renderView()}
      </div>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
