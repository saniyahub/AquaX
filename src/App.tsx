import  React, { useState, useEffect } from 'react';
import { Droplets, Users, Bell, BarChart3, Moon, Sun } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ConsumerApp from './components/ConsumerApp';
import AlertSystem from './components/AlertSystem';
import AuthorityView from './components/AuthorityView';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [nightMode, setNightMode] = useState(false);
  const [userRole, setUserRole] = useState<'citizen' | 'authority'>('citizen');

  const tabs = [
    { id: 'dashboard', label: 'NRW Dashboard', icon: BarChart3 },
    { id: 'consumer', label: 'Conservation', icon: Users },
    { id: 'alerts', label: 'Alerts', icon: Bell }
  ];

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 22 || hour <= 5) {
      setNightMode(true);
    }
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      nightMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <header className={`shadow-sm border-b px-8 py-4 transition-colors duration-300 ${
        nightMode ? 'bg-gray-800 border-gray-700' : 'bg-white'
      }`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Droplets className="h-8 w-8 text-blue-500" />
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              nightMode ? 'text-white' : 'text-gray-900'
            }`}>AquaX</h1>
            <span className="text-sm px-2 py-1 bg-green-100 text-green-800 rounded-full font-medium">
              {userRole === 'authority' ? 'Authority' : 'Citizen'}
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setUserRole(userRole === 'citizen' ? 'authority' : 'citizen')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                nightMode 
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Switch to {userRole === 'citizen' ? 'Authority' : 'Citizen'}
            </button>
            
            <button
              onClick={() => setNightMode(!nightMode)}
              className={`p-2 rounded-lg transition-colors ${
                nightMode 
                  ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {nightMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            
            <nav className="flex space-x-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-500 text-white'
                        : nightMode
                        ? 'text-gray-300 hover:bg-gray-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main>
        {activeTab === 'dashboard' && <Dashboard nightMode={nightMode} userRole={userRole} />}
        {activeTab === 'consumer' && <ConsumerApp nightMode={nightMode} />}
        {activeTab === 'alerts' && userRole === 'authority' ? 
          <AuthorityView nightMode={nightMode} /> : 
          <AlertSystem nightMode={nightMode} />
        }
      </main>
    </div>
  );
}

export default App;
 