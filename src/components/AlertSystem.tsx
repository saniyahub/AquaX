import  React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, MapPin, Phone, Mail, Send } from 'lucide-react';

interface AlertSystemProps {
  nightMode: boolean;
}

const AlertSystem: React.FC<AlertSystemProps> = ({ nightMode }) => {
  const [reportData, setReportData] = useState({
    location: '',
    description: '',
    reporterName: '',
    contact: '',
    type: 'leak'
  });

  const [submitted, setSubmitted] = useState(false);

  const alerts = [
    {
      id: 1,
      type: 'critical',
      title: 'Water Leak Reported',
      location: 'Sector 15, Block A',
      description: 'Large puddle formation near main pipeline. Community member reported continuous water flow.',
      timestamp: '2024-01-15 14:30',
      status: 'active',
      reportedBy: 'Citizen Report'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Pressure Drop Alert',
      location: 'Zone B Distribution', 
      description: 'Automatic sensor detected 15% pressure drop. Investigating potential leak.',
      timestamp: '2024-01-15 12:15',
      status: 'investigating',
      reportedBy: 'System Alert'
    },
    {
      id: 3,
      type: 'info',
      title: 'Theft Investigation',
      location: 'Sector 8, Commercial Area',
      description: 'Unusual night-time consumption pattern detected. Site inspection scheduled.',
      timestamp: '2024-01-15 09:00',
      status: 'scheduled',
      reportedBy: 'NRW Detection'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setReportData({ location: '', description: '', reporterName: '', contact: '', type: 'leak' });
    }, 3000);
  };

  const cardClass = `rounded-xl shadow-sm transition-colors duration-300 ${
    nightMode ? 'bg-gray-800' : 'bg-white'
  }`;

  const textClass = nightMode ? 'text-gray-200' : 'text-gray-900';
  const mutedTextClass = nightMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-3xl font-bold ${textClass}`}>
          Citizen Alert & Reporting
        </h2>
        <div className="flex items-center space-x-2 text-green-600">
          <CheckCircle className="h-5 w-5" />
          <span className="font-medium">Response Team Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-2 ${cardClass}`}>
          <div className={`p-6 border-b ${nightMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`text-xl font-semibold ${textClass}`}>Community Reports & Alerts</h3>
          </div>
          <div className={`divide-y ${nightMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
            {alerts.map((alert) => (
              <div key={alert.id} className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className={`h-5 w-5 flex-shrink-0 ${
                    alert.type === 'critical' ? 'text-red-500' :
                    alert.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className={`font-medium ${textClass}`}>{alert.title}</h4>
                        <div className={`flex items-center space-x-2 mt-1 text-sm ${mutedTextClass}`}>
                          <MapPin className="h-4 w-4" />
                          <span>{alert.location}</span>
                        </div>
                        <p className={`text-sm mt-2 ${mutedTextClass}`}>{alert.description}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className={`flex items-center space-x-2 text-xs ${mutedTextClass}`}>
                            <Clock className="h-3 w-3" />
                            <span>{alert.timestamp}</span>
                          </div>
                          <span className="text-xs text-blue-600 font-medium">{alert.reportedBy}</span>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        alert.status === 'active' ? 'bg-red-100 text-red-800' :
                        alert.status === 'investigating' ? 'bg-yellow-100 text-yellow-800' :
                        alert.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {alert.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className={`${cardClass} p-6`}>
            <h3 className={`text-lg font-semibold mb-4 ${textClass}`}>Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className={mutedTextClass}>Reports This Week</span>
                <span className={`font-medium text-blue-600`}>12</span>
              </div>
              <div className="flex justify-between">
                <span className={mutedTextClass}>Resolved Today</span>
                <span className={`font-medium text-green-600`}>8</span>
              </div>
              <div className="flex justify-between">
                <span className={mutedTextClass}>Under Investigation</span>
                <span className={`font-medium text-yellow-600`}>3</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className={`font-medium ${mutedTextClass}`}>Avg Response Time</span>
                <span className={`font-medium text-blue-600`}>2.5 hours</span>
              </div>
            </div>
          </div>

          <div className={`${cardClass} p-6`}>
            <h3 className={`text-lg font-semibold mb-4 ${textClass}`}>Emergency Contacts</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                <Phone className="h-5 w-5 text-red-500" />
                <div>
                  <p className="font-medium text-red-800">Water Emergency</p>
                  <p className="text-sm text-red-600">1800-WATER-911</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <Mail className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-medium text-blue-800">Report Email</p>
                  <p className="text-sm text-blue-600">report@aquax.city</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`${cardClass} p-6`}>
        <h3 className={`text-xl font-semibold mb-4 ${textClass}`}>Report Water Issue</h3>
        
        {submitted ? (
          <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-green-600 mb-2">Report Submitted!</h4>
            <p className={mutedTextClass}>Thank you for helping our community. Our response team will investigate within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={`block text-sm font-medium mb-2 ${textClass}`}>Report Type</label>
              <select
                value={reportData.type}
                onChange={(e) => setReportData({...reportData, type: e.target.value})}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  nightMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                }`}
              >
                <option value="leak">Water Leak</option>
                <option value="theft">Suspected Theft</option>
                <option value="quality">Water Quality Issue</option>
                <option value="pressure">Low Pressure</option>
              </select>
            </div>
            
            <div>
              <label className={`block text-sm font-medium mb-2 ${textClass}`}>Your Name</label>
              <input
                type="text"
                value={reportData.reporterName}
                onChange={(e) => setReportData({...reportData, reporterName: e.target.value})}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  nightMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                }`}
                required
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium mb-2 ${textClass}`}>Location</label>
              <input
                type="text"
                value={reportData.location}
                onChange={(e) => setReportData({...reportData, location: e.target.value})}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  nightMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                }`}
                placeholder="Street address, sector, or landmark"
                required
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium mb-2 ${textClass}`}>Contact Number</label>
              <input
                type="tel"
                value={reportData.contact}
                onChange={(e) => setReportData({...reportData, contact: e.target.value})}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  nightMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                }`}
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${textClass}`}>Description</label>
              <textarea
                value={reportData.description}
                onChange={(e) => setReportData({...reportData, description: e.target.value})}
                rows={4}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  nightMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                }`}
                placeholder="Please describe the issue in detail..."
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <button
                type="submit"
                className="flex items-center justify-center space-x-2 w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                <Send size={16} />
                <span>Submit Report</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AlertSystem;
 