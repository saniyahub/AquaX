import  React, { useState, useEffect } from 'react';
import { Droplets, Award, Leaf, TrendingUp } from 'lucide-react';

interface SavingsData {
  water_saved_liters: number;
  reward_points: number;
  co2_saved_kg: number;
  message: string;
}

const SavingsImpactMeter: React.FC = () => {
  const [baseline, setBaseline] = useState<number>(500);
  const [actual, setActual] = useState<number>(350);
  const [savings, setSavings] = useState<SavingsData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const calculateSavings = async () => {
    setLoading(true);
    setError('');
    
    // Simulate backend calculation for demo
    const water_saved = Math.max(0, baseline - actual);
    const reward_points = Math.floor(water_saved / 50);
    const co2_saved = water_saved * 0.0003;
    const buckets = Math.floor(water_saved / 40);
    
    setTimeout(() => {
      setSavings({
        water_saved_liters: water_saved,
        reward_points: reward_points,
        co2_saved_kg: parseFloat(co2_saved.toFixed(4)),
        message: `You saved ${water_saved.toFixed(0)}L = ${buckets} buckets of water = ${reward_points} points`
      });
      setLoading(false);
    }, 500);

    /* 
    // Uncomment when Python backend is running
    try {
      const response = await fetch('http://localhost:8000/calculate_savings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseline, actual, user_id: 'demo_user' })
      });
      const data = await response.json();
      setSavings(data);
    } catch (error) {
      setError('Backend not available - showing simulated data');
      console.error('Error calculating savings:', error);
    }
    */
  };

  useEffect(() => {
    calculateSavings();
  }, [baseline, actual]);

  const progressPercentage = savings ? Math.min((savings.water_saved_liters / 200) * 100, 100) : 0;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <TrendingUp className="text-green-600" />
        Savings Impact Meter
      </h2>

      {error && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Baseline Usage (L/day)
          </label>
          <input
            type="number"
            value={baseline}
            onChange={(e) => setBaseline(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Actual Usage (L/day)
          </label>
          <input
            type="number"
            value={actual}
            onChange={(e) => setActual(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      )}

      {savings && !loading && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-500 text-white p-4 rounded-lg text-center">
              <Droplets className="mx-auto mb-2" size={24} />
              <div className="text-2xl font-bold">{savings.water_saved_liters.toFixed(0)}L</div>
              <div className="text-sm opacity-90">Water Saved</div>
            </div>
            <div className="bg-green-500 text-white p-4 rounded-lg text-center">
              <Award className="mx-auto mb-2" size={24} />
              <div className="text-2xl font-bold">{savings.reward_points}</div>
              <div className="text-sm opacity-90">Reward Points</div>
            </div>
            <div className="bg-emerald-500 text-white p-4 rounded-lg text-center">
              <Leaf className="mx-auto mb-2" size={24} />
              <div className="text-2xl font-bold">{savings.co2_saved_kg.toFixed(3)}kg</div>
              <div className="text-sm opacity-90">CO₂ Reduced</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Progress to Next Milestone</span>
              <span className="text-sm text-gray-600">{progressPercentage.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-4 rounded-lg text-center">
            <div className="text-lg font-semibold">{savings.message}</div>
            <div className="text-sm mt-2 opacity-90">Every drop counts – Your savings are securing tomorrow</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavingsImpactMeter;
 