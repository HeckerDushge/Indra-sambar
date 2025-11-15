import { useState, useEffect } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { DisplayScreen } from './components/DisplayScreen';
import { DataProvider } from './components/DataContext';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Simple password check (in production, this should be more secure)
  const handleAdminLogin = () => {
    if (adminPassword === 'admin123') {
      setIsAuthenticated(true);
      setIsAdminMode(true);
    } else {
      alert('Буруу нууц үг');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdminMode(false);
    setAdminPassword('');
  };

  return (
    <DataProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Admin Login Button */}
        {!isAdminMode && (
          <div className="fixed top-4 right-4 z-50">
            <div className="flex gap-2">
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Админ нууц үг"
                className="px-3 py-2 border rounded-lg"
                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
              />
              <button
                onClick={handleAdminLogin}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Админ
              </button>
            </div>
          </div>
        )}

        {isAdminMode && (
          <div className="fixed top-4 right-4 z-50">
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Гарах
            </button>
          </div>
        )}

        {/* Main Content */}
        {isAdminMode ? <AdminPanel /> : <DisplayScreen />}
      </div>
    </DataProvider>
  );
}