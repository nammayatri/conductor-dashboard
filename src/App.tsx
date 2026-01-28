import { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import type { ConductorTokenResponse } from './services/api';

function AppContent() {
  const [token, setToken] = useState<string | null>(null);
  const [conductorData, setConductorData] = useState<ConductorTokenResponse | null>(null);

  // Check for stored session on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('conductorToken');
    const storedData = localStorage.getItem('conductorData');
    if (storedToken) {
      setToken(storedToken);
      try {
        if (storedData) setConductorData(JSON.parse(storedData));
      } catch (e) {
        console.error('Failed to parse stored conductor data', e);
      }
    }
  }, []);

  const handleLogin = (newToken: string, data: ConductorTokenResponse | null) => {
    setToken(newToken);
    setConductorData(data);
    localStorage.setItem('conductorToken', newToken);
    localStorage.setItem('conductorData', JSON.stringify(data));
  };

  const handleLogout = () => {
    setToken(null);
    setConductorData(null);
    localStorage.removeItem('conductorToken');
    localStorage.removeItem('conductorData');
  };

  return (
    <div className="antialiased text-slate-900 bg-slate-50 min-h-screen">
      {!token ? (
        <LoginPage onLoginSuccess={handleLogin} />
      ) : (
        <Dashboard
          token={token}
          conductorData={conductorData}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
