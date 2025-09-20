import  React, { useState, useEffect } from 'react';
import { AlertTriangle, Users, MapPin, TrendingUp, Activity, Bell } from 'lucide-react';

interface AuthorityViewProps {
  nightMode: boolean;
}

const AuthorityView: React.FC<AuthorityViewProps> = ({ nightMode }) => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'critical',
      title: 'Major Pipeline Leak',
      location: 'Zone C - Sector 15',
      description: 'Significant pressure drop detected. Estimated loss: 150L/min. Multiple citizen reports received.',
      timestamp: '2024-01-15 14:30',
      status: 'active',
      priority: 'high',
      assignedTeam: 'Team Alpha',
      estimatedLoss: 2160
    },
    {
      id: 2,
      type: 'warning',
      title: 'Suspicious Usage Pattern',
      location: 'Zone B - Commercial District', 
      description: 'Night-time consumption 40% above normal. Potential unauthorized usage detected.',
      timestamp: '2024-01-15 12:15',
      status: 'investigating',
      priority: 'medium',
      assignedTeam: 'Team Beta',
      estimatedLoss: 480
    },
    {
      id: 3,
      type: 'info',
      title: 'Maintenance Required',
      location: 'Zone A - Residential Block',
      description: 'Pressure sensor malfunction. Scheduled maintenance needed for accurate monitoring.',
      timestamp: '2024-01-15 09:00',
      status: 'scheduled',
      priority: 'low',
      assignedTeam: 'Maintenance',
      estimatedLoss: 0
    }
  ]);

  const [stats, setStats] = useState({
    totalAlerts: 15,
    activeIncidents: 3,
    teamResponseTime: 18,
    citizenReports: 8,
    totalWaterSaved: 3240,
    nrwReduction: 12.5
  });

  const zones = [
    { name: 'Zone A', status: 'normal', alerts: 1, population: 15000, consumption: 450000 },
    { name: 'Zone B', status: 'warning', alerts: 2, population: 22000, consumption: 680000 },
    { name: 'Zone C', status: 'critical', alerts: 4, population: 18000, consumption: 520000 },
    { name: 'Zone D', status: 'normal', alerts: 0, population: 12000, consumption: 360000 }
  ];

  const cardClass = `p-6 rounded-xl shadow-sm transition-colors duration-300 ${
    nightMode ? 'bg-gray-800' : 'bg-white'
  }`;

  const textClass = nightMode ? 'text-gray-200' : 'text-gray-900';
  const mutedTextClass = nightMode ? 'text-gray-400' : 'text-gray-600';

  const handleAlertAction = (alertId: number, action: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: action === 'resolve' ? 'resolved' : 'investigating' }
        : alert
    ));
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-3xl font-bold ${textClass}`}>
          Municipal Authority Dashboard
        </h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            <Activity size={16} />
            <span>Live Monitoring</span>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
            <Bell size={16} />
            <span>{stats.activeIncidents} Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-600 text-sm font-medium">Total Alerts</span>
            <AlertTriangle className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-blue-900">{stats.totalAlerts}</div>
          <div className="text-xs text-green-600 font-medium mt-1">↓ 15% from last week</div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-red-600 text-sm font-medium">Active Incidents</span>
            <Activity className="h-5 w-5 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-red-900">{stats.activeIncidents}</div>
          <div className="text-xs text-red-600 font-medium mt-1">Requires attention</div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-600 text-sm font-medium">Response Time</span>
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-green-900">{stats.teamResponseTime}min</div>
          <div className="text-xs text-green-600 font-medium mt-1">↓ 8min improved</div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-600 text-sm font-medium">Citizen Reports</span>
            <Users className="h-5 w-5 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-purple-900">{stats.citizenReports}</div>
          <div className="text-xs text-purple-600 font-medium mt-1">This week</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 ${cardClass}`}>
          <div className={`flex items-center justify-between mb-6`}>
            <h3 className={`text-xl font-semibold ${textClass}`}>Priority Alerts Queue</h3>
            <select className={`px-3 py-1 rounded border text-sm ${
              nightMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
            }`}>
              <option>All Priorities</option>
              <option>High Priority</option>
              <option>Medium Priority</option>
              <option>Low Priority</option>
            </select>
          </div>
          
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className={`border rounded-lg p-4 ${
                nightMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <AlertTriangle className={`h-5 w-5 flex-shrink-0 mt-1 ${
                      alert.type === 'critical' ? 'text-red-500' :
                      alert.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className={`font-medium ${textClass}`}>{alert.title}</h4>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          alert.priority === 'high' ? 'bg-red-100 text-red-800' :
                          alert.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {alert.priority.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className={`flex items-center space-x-2 mb-2 text-sm ${mutedTextClass}`}>
                        <MapPin className="h-4 w-4" />
                        <span>{alert.location}</span>
                        <span>•</span>
                        <span>Team: {alert.assignedTeam}</span>
                      </div>
                      
                      <p className={`text-sm ${mutedTextClass} mb-3`}>{alert.description}</p>
                      
                      {alert.estimatedLoss > 0 && (
                        <div className="text-sm font-medium text-red-600 mb-3">
                          Estimated Loss: {alert.estimatedLoss}L/day
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-2">
                        {alert.status === 'active' && (
                          <>
                            <button
                              onClick={() => handleAlertAction(alert.id, 'investigate')}
                              className="px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600 transition-colors"
                            >
                              Assign Team
                            </button>
                            <button
                              onClick={() => handleAlertAction(alert.id, 'resolve')}
                              className="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors"
                            >
                              Mark Resolved
                            </button>
                          </>
                        )}
                        {alert.status === 'investigating' && (
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded font-medium">
                            Under Investigation
                          </span>
                        )}
                        {alert.status === 'resolved' && (
                          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                            Resolved
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className={`text-xs ${mutedTextClass} text-right`}>
                    {alert.timestamp}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className={cardClass}>
            <h3 className={`text-lg font-semibold mb-4 ${textClass}`}>Zone Status Overview</h3>
            <div className="space-y-3">
              {zones.map((zone, index) => (
                <div key={index} className={`p-3 border rounded-lg ${
                  nightMode ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-medium ${textClass}`}>{zone.name}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      zone.status === 'normal' ? 'bg-green-100 text-green-800' :
                      zone.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {zone.status.toUpperCase()}
                    </span>
                  </div>
                  <div className={`space-y-1 text-xs ${mutedTextClass}`}>
                    <div className="flex justify-between">
                      <span>Population:</span>
                      <span>{zone.population.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Daily Usage:</span>
                      <span>{(zone.consumption / 1000).toFixed(0)}kL</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Active Alerts:</span>
                      <span className={zone.alerts > 0 ? 'text-red-500' : 'text-green-500'}>
                        {zone.alerts}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={cardClass}>
            <h3 className={`text-lg font-semibold mb-4 ${textClass}`}>Conservation Impact</h3>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{stats.totalWaterSaved.toLocaleString()}L</div>
                <div className={`text-sm ${mutedTextClass}`}>Water Saved This Month</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.nrwReduction}%</div>
                <div className={`text-sm ${mutedTextClass}`}>NRW Reduction Achieved</div>
              </div>
              
              <div className="pt-4 border-t space-y-2">
                <div className="flex justify-between text-sm">
                  <span className={mutedTextClass}>Families Supported:</span>
                  <span className={`font-medium ${textClass}`}>108</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={mutedTextClass}>CO₂ Reduced:</span>
                  <span className={`font-medium ${textClass}`}>0.97kg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={mutedTextClass}>Cost Savings:</span>
                  <span className={`font-medium ${textClass}`}>₹6,480</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorityView;
 