import  React, { useState, useEffect } from 'react';
import { AlertTriangle, TrendingUp, Activity, MapPin, Zap } from 'lucide-react';

interface DashboardProps {
  nightMode: boolean;
  userRole: 'citizen' | 'authority';
}

const Dashboard: React.FC<DashboardProps> = ({ nightMode, userRole }) => {
  const [liveData, setLiveData] = useState({
    totalSupplied: 4100,
    waterLoss: 840,
    revenueImpact: 2940,
    nrwPercentage: 20.5
  });

  const [zones, setZones] = useState([
    { zone: 'Zone A', flow: 850, pressure: 42, status: 'normal', loss: 5.2 },
    { zone: 'Zone B', flow: 720, pressure: 38, status: 'warning', loss: 15.8 },
    { zone: 'Zone C', flow: 650, pressure: 45, status: 'critical', loss: 32.1 },
    { zone: 'Zone D', flow: 890, pressure: 41, status: 'normal', loss: 7.3 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        totalSupplied: prev.totalSupplied + Math.floor(Math.random() * 20 - 10),
        waterLoss: prev.waterLoss + Math.floor(Math.random() * 10 - 5),
        revenueImpact: prev.revenueImpact + Math.floor(Math.random() * 50 - 25),
        nrwPercentage: +(prev.waterLoss / prev.totalSupplied * 100).toFixed(1)
      }));

      setZones(prev => prev.map(zone => ({
        ...zone,
        flow: zone.flow + Math.floor(Math.random() * 40 - 20),
        pressure: zone.pressure + Math.floor(Math.random() * 6 - 3)
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const cardClass = `p-6 rounded-xl shadow-sm transition-colors duration-300 ${
    nightMode ? 'bg-gray-800' : 'bg-white'
  }`;

  const textClass = nightMode ? 'text-gray-200' : 'text-gray-900';
  const mutedTextClass = nightMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-3xl font-bold ${textClass}`}>
          NRW Detection Dashboard
        </h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
            <Activity size={16} />
            <span>Live Data</span>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
            <AlertTriangle size={16} />
            <span>{liveData.nrwPercentage}% NRW Loss</span>
          </div>
        </div>
      </div>

      <div 
        className="w-full h-64 bg-cover bg-center rounded-xl relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1752584157693-ca0e952cba00?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHBpcGVsaW5lJTIwbmV0d29yayUyMG1vbml0b3JpbmclMjBpbmZyYXN0cnVjdHVyZXxlbnwwfHx8fDE3NTgyNzY0Mjd8MA&ixlib=rb-4.1.0&fit=fillmax&h=400&w=1200')`
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 rounded-xl" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-semibold">Real-time Pipeline Network</h3>
          <p className="text-sm opacity-90">Live monitoring across 4 zones with anomaly detection</p>
        </div>
        <div className="absolute top-4 right-4 bg-white bg-opacity-90 p-3 rounded-lg">
          <div className="text-sm font-medium text-gray-800">Current Loss Rate</div>
          <div className="text-2xl font-bold text-red-600">{liveData.nrwPercentage}%</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-600 text-sm font-medium">Total Supplied</span>
            <TrendingUp className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-blue-900">{liveData.totalSupplied.toLocaleString()}L</div>
          <div className="text-xs text-green-600 font-medium mt-1">↗ 2.3% from yesterday</div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-red-600 text-sm font-medium">Water Loss (NRW)</span>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-red-900">{liveData.waterLoss.toLocaleString()}L</div>
          <div className="text-xs text-red-600 font-medium mt-1">↗ {liveData.nrwPercentage}% loss rate</div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-600 text-sm font-medium">Revenue Impact</span>
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-green-900">₹{liveData.revenueImpact.toLocaleString()}</div>
          <div className="text-xs text-red-600 font-medium mt-1">Daily loss estimate</div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 rounded-xl text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2 flex items-center space-x-2">
              <Zap className="h-6 w-6" />
              <span>Savings Impact Meter</span>
            </h3>
            <p className="text-green-100 mb-4">Real-time conservation impact visualization</p>
            
            <div className="grid grid-cols-4 gap-6 mt-6">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm text-green-100">Water Saved Today</span>
                  <span className="text-yellow-300">💧</span>
                </div>
                <div className="text-xl font-bold">1,240L</div>
                <div className="text-xs text-green-200">= 25 buckets</div>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm text-green-100">Families Supplied</span>
                  <span className="text-yellow-300">👨‍👩‍👧‍👦</span>
                </div>
                <div className="text-xl font-bold">45 Families</div>
                <div className="text-xs text-green-200">1 day supply</div>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm text-green-100">Water Tankers</span>
                  <span className="text-yellow-300">🚛</span>
                </div>
                <div className="text-xl font-bold">2.5 Saved</div>
                <div className="text-xs text-green-200">Delivery trips</div>
              </div>

              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm text-green-100">CO₂ Reduction</span>
                  <span className="text-yellow-300">🌍</span>
                </div>
                <div className="text-xl font-bold">0.372kg</div>
                <div className="text-xs text-green-200">Carbon saved</div>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-green-100 mb-1">Conservation Impact</div>
            <div className="text-4xl font-bold">85%</div>
            <div className="text-sm text-green-200">Efficiency Score</div>
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h3 className={`text-xl font-semibold mb-4 ${textClass}`}>Live Zone Analysis & Heat Map</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {zones.map((zone, index) => (
            <div key={index} className={`p-4 border rounded-lg transition-colors duration-300 ${
              nightMode ? 'border-gray-600' : 'border-gray-200'
            }`}>
              <div className="flex justify-between items-center mb-3">
                <span className={`font-medium ${textClass}`}>{zone.zone}</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  zone.status === 'normal' ? 'bg-green-100 text-green-800' :
                  zone.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {zone.status.toUpperCase()}
                </span>
              </div>
              <div className={`space-y-2 text-sm ${mutedTextClass}`}>
                <div className="flex justify-between">
                  <span>Flow:</span>
                  <span className="font-medium">{zone.flow}L/min</span>
                </div>
                <div className="flex justify-between">
                  <span>Pressure:</span>
                  <span className="font-medium">{zone.pressure} PSI</span>
                </div>
                <div className="flex justify-between">
                  <span>NRW Loss:</span>
                  <span className={`font-medium ${
                    zone.loss > 25 ? 'text-red-500' : zone.loss > 15 ? 'text-yellow-500' : 'text-green-500'
                  }`}>
                    {zone.loss}%
                  </span>
                </div>
              </div>
              
              <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    zone.loss > 25 ? 'bg-red-500' : zone.loss > 15 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{width: `${Math.min(zone.loss * 3, 100)}%`}}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {userRole === 'authority' && (
        <div className={cardClass}>
          <h3 className={`text-xl font-semibold mb-4 ${textClass}`}>Anomaly Detection Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                <span className="font-medium text-red-800">Critical Anomaly</span>
              </div>
              <p className="text-sm text-red-700">Zone C showing 32% loss - possible major leak detected</p>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center space-x-2 mb-2">
                <MapPin className="h-5 w-5 text-yellow-500" />
                <span className="font-medium text-yellow-800">Pattern Alert</span>
              </div>
              <p className="text-sm text-yellow-700">Zone B flow 15% above normal - investigate for theft</p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="h-5 w-5 text-blue-500" />
                <span className="font-medium text-blue-800">Night Mode Active</span>
              </div>
              <p className="text-sm text-blue-700">Enhanced monitoring during off-peak hours</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
 