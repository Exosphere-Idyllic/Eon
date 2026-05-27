import { useState, useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import PaymentError from './pages/PaymentError';
import './App.css';

function AppContent() {
  const { user } = useContext(AppContext);
  const [view, setView] = useState('landing');



  const renderView = () => {
    switch (view) {
      case 'landing':
        return <LandingPage setView={setView} />;
      case 'auth-login':
        return <Auth initialMode="login" setView={setView} />;
      case 'auth-register':
        return <Auth initialMode="register" setView={setView} />;
      case 'dashboard':
        if (!user) return <Auth initialMode="login" setView={setView} />;
        return <Dashboard />;
      case 'pricing':
        return <Pricing setView={setView} />;
      case 'payment-error':
        return <PaymentError setView={setView} />;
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
