import { useState, useEffect } from 'react';
import Auth from './components/Auth';
import ClientApp from './components/ClientApp';
import DriverApp from './components/DriverApp';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    }
  }, [token]);

  const handleLogin = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  if (!token) {
    return <Auth onLogin={handleLogin} />;
  }

  return user?.role === 'driver' ? (
    <DriverApp user={user} onLogout={handleLogout} />
  ) : (
    <ClientApp user={user} onLogout={handleLogout} />
  );
}

export default App;
