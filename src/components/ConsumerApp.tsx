import  React, { useState, useEffect } from 'react';
import { Droplets, Award, Target, Leaf, Star, Trophy, Gift } from 'lucide-react';

interface ConsumerAppProps {
  nightMode: boolean;
}

const ConsumerApp: React.FC<ConsumerAppProps> = ({ nightMode }) => {
  const [usage, setUsage] = useState({
    today: 245,
    target: 200,
    monthly: 6750,
    monthlyTarget: 7000,
    saved: 450
  });

  const [badges, setBadges] = useState([
    { name: 'Water Warrior', earned: true, icon: '🛡️' },
    { name: 'Eco Champion', earned: true, icon: '🌱' },
    { name: 'Leak Detective', earned: false, icon: '🔍' },
    { name: 'Conservation Master', earned: false, icon: '🏆' }
  ]);

  const [personalizedTips, setPersonalizedTips] = useState([
    { tip: "Your morning shower uses 35L - reduce by 2 minutes to save 10L daily", priority: 'high' },
    { tip: "Fix that dripping kitchen tap - it's wasting 15L per day", priority: 'critical' },
    { tip: "Run dishwasher only when full - you'll save 25L per cycle", priority: 'medium' },
    { tip: "Water your garden at 6 AM to reduce evaporation by 40%", priority: 'low' }
  ]);

  const cardClass = `p-6 rounded-xl shadow-sm transition-colors duration-300 ${
    nightMode ? 'bg-gray-800' : 'bg-white'
  }`;

  const textClass = nightMode ? 'text-gray-200' : 'text-gray-900';
  const mutedTextClass = nightMode ? 'text-gray-400' : 'text-gray-600';

  useEffect(() => {
    const interval = setInterval(() => {
      setUsage(prev => ({
        ...prev,
        today: Math.max(180, prev.today + Math.floor(Math.random() * 10 - 5))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-3xl font-bold ${textClass}`}>
          Water Conservation Dashboard
        </h2>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            <span className={`text-xl font-bold text-blue-600`}>485 Points</span>
          </div>
          <div className="flex items-center space-x-2">
            <Gift className="h-5 w-5 text-purple-500" />
            <span className={`text-sm font-medium ${textClass}`}>Level 12</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={cardClass}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-semibold ${textClass}`}>Today's Usage</h3>
            <Droplets className="h-6 w-6 text-blue-500" />
          </div>
          <div className={`text-3xl font-bold mb-2 ${
            usage.today > usage.target ? 'text-red-600' : 'text-green-600'
          }`}>
            {usage.today}L
          </div>
          <div className={`text-sm ${mutedTextClass} mb-2`}>Target: {usage.target}L</div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${
                usage.today > usage.target ? 'bg-red-500' : 'bg-green-500'
              }`}
              style={{width: `${Math.min((usage.today / usage.target) * 100, 100)}%`}}
            ></div>
          </div>
          <div className={`text-xs mt-2 font-medium ${
            usage.today > usage.target ? 'text-red-600' : 'text-green-600'
          }`}>
            {usage.today > usage.target ? `${usage.today - usage.target}L over target` : 'On track!'}
          </div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-semibold ${textClass}`}>Monthly Progress</h3>
            <Target className="h-6 w-6 text-green-500" />
          </div>
          <div className={`text-3xl font-bold text-green-600 mb-2`}>
            {usage.monthly.toLocaleString()}L
          </div>
          <div className={`text-sm ${mutedTextClass} mb-2`}>Target: {usage.monthlyTarget.toLocaleString()}L</div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="h-3 bg-green-500 rounded-full transition-all duration-500" 
              style={{width: `${(usage.monthly / usage.monthlyTarget) * 100}%`}}
            ></div>
          </div>
          <div className="text-sm text-green-600 mt-2 font-medium">Excellent! Ahead of target</div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-semibold ${textClass}`}>Impact Score</h3>
            <Leaf className="h-6 w-6 text-emerald-500" />
          </div>
          <div className="text-3xl font-bold text-emerald-600 mb-2">{usage.saved}L</div>
          <div className={`space-y-1 text-sm ${mutedTextClass}`}>
            <div>CO₂ Saved: {(usage.saved * 0.0003).toFixed(2)}kg</div>
            <div>Money Saved: ₹{Math.floor(usage.saved * 0.02)}</div>
            <div>Reward Points: +{Math.floor(usage.saved / 50)}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cardClass}>
          <h3 className={`text-xl font-semibold mb-4 ${textClass}`}>Achievement Badges</h3>
          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge, index) => (
              <div key={index} className={`p-4 border rounded-lg text-center transition-all duration-300 ${
                badge.earned 
                  ? nightMode 
                    ? 'border-green-500 bg-green-900 bg-opacity-20' 
                    : 'border-green-200 bg-green-50'
                  : nightMode
                  ? 'border-gray-600 bg-gray-700'
                  : 'border-gray-200 bg-gray-50'
              }`}>
                <div className="text-2xl mb-2">{badge.icon}</div>
                <div className={`text-sm font-medium ${
                  badge.earned ? 'text-green-600' : mutedTextClass
                }`}>
                  {badge.name}
                </div>
                {badge.earned && (
                  <div className="text-xs text-green-500 mt-1">✓ Earned</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={cardClass}>
          <h3 className={`text-xl font-semibold mb-4 ${textClass}`}>Personalized Tips</h3>
          <div className="space-y-3">
            {personalizedTips.map((item, index) => (
              <div key={index} className={`p-3 rounded-lg border-l-4 ${
                item.priority === 'critical' ? 'bg-red-50 border-red-400' :
                item.priority === 'high' ? 'bg-orange-50 border-orange-400' :
                item.priority === 'medium' ? 'bg-blue-50 border-blue-400' :
                'bg-green-50 border-green-400'
              }`}>
                <div className="flex items-start justify-between">
                  <p className="text-sm text-gray-700 flex-1">{item.tip}</p>
                  <span className={`text-xs px-2 py-1 rounded font-medium ml-2 ${
                    item.priority === 'critical' ? 'bg-red-100 text-red-700' :
                    item.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                    item.priority === 'medium' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {item.priority.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h3 className={`text-xl font-semibold mb-4 ${textClass}`}>Community Leaderboard</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <span className="font-medium">Priya Sharma</span>
                <div className="text-xs text-gray-600">Saved 1,250L this month</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-yellow-700 font-medium">892 pts</span>
            </div>
          </div>
          
          <div className={`flex items-center justify-between p-3 rounded-lg ${
            nightMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-400 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <span className="font-medium">Raj Patel</span>
                <div className="text-xs text-gray-600">Saved 980L this month</div>
              </div>
            </div>
            <span className={`font-medium ${mutedTextClass}`}>756 pts</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
              <div>
                <span className="font-medium">Maya Singh</span>
                <div className="text-xs text-gray-600">Saved 845L this month</div>
              </div>
            </div>
            <span className="text-orange-700 font-medium">623 pts</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">127</div>
              <div>
                <span className="font-medium">You (Arjun Kumar)</span>
                <div className="text-xs text-gray-600">Saved 450L this month</div>
              </div>
            </div>
            <span className="text-blue-700 font-medium">485 pts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsumerApp;
 