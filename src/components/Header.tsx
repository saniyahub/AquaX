import  { useState } from 'react';
import { Menu, X, User, Settings, Globe } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: 'citizen' | 'authority';
  setUserRole: (role: 'citizen' | 'authority') => void;
}

export default function Header({ activeTab, setActiveTab, userRole, setUserRole }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'NRW Dashboard', icon: Globe },
    { id: 'consumer', label: 'Consumer App', icon: User },
    { id: 'alerts', label: 'Alert System', icon: Settings },
    { id: 'roadmap', label: 'Roadmap', icon: Menu }
  ];

  return (
    <header className="bg-white shadow-lg border-b-4 border-water-500">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-water-700">💧 AquaX</div>
            <div className="hidden md:flex space-x-1">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-water-500 text-white'
                        : 'text-gray-600 hover:bg-water-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 inline mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as 'citizen' | 'authority')}
              className="px-3 py-2 border rounded-lg bg-white"
            >
              <option value="authority">Water Authority</option>
              <option value="citizen">Citizen</option>
            </select>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-water-500 text-white'
                      : 'text-gray-600 hover:bg-water-100'
                  }`}
                >
                  <Icon className="w-4 h-4 inline mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
 