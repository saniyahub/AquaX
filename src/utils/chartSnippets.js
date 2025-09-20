//  Simple chart generation snippets for AquaX demo

// 1. Bar Chart: Supplied vs Billed Water
export const generateNRWChart = (data) => {
  const chartData = {
    labels: data.map(zone => zone.zone),
    datasets: [
      {
        label: 'Water Supplied (L)',
        data: data.map(zone => zone.supplied),
        backgroundColor: '#3B82F6',
      },
      {
        label: 'Water Billed (L)', 
        data: data.map(zone => zone.billed),
        backgroundColor: '#10B981',
      },
      {
        label: 'Water Loss (L)',
        data: data.map(zone => zone.loss),
        backgroundColor: '#EF4444',
      }
    ]
  };
  
  return chartData;
};

// 2. Heatmap Data: Loss Zones
export const generateLossHeatmap = () => {
  return [
    { zone: 'A', x: 1, y: 1, loss: 20.8, color: '#FED7AA' },
    { zone: 'B', x: 2, y: 1, loss: 10.0, color: '#BBF7D0' },
    { zone: 'C', x: 1, y: 2, loss: 30.0, color: '#FECACA' },
    { zone: 'D', x: 2, y: 2, loss: 10.0, color: '#BBF7D0' }
  ];
};

// 3. Pie Chart: Household Usage Categories
export const generateUsagePieChart = () => {
  return {
    labels: ['Optimal Users', 'Over-consumption', 'Conservation Champions'],
    data: [65, 25, 10],
    colors: ['#10B981', '#EF4444', '#8B5CF6']
  };
};

// 4. Time Series: Anomaly Detection
export const generateAnomalyTimeSeries = () => {
  return {
    normalHours: [
      { time: '06:00', flow: 450 },
      { time: '12:00', flow: 380 },
      { time: '18:00', flow: 420 },
      { time: '22:00', flow: 180 }
    ],
    anomalies: [
      { time: '02:15', flow: 150, type: 'leak' },
      { time: '01:45', flow: 200, type: 'theft' }
    ]
  };
};

// 5. Savings Meter Calculation
export const calculateSavings = (totalSaved) => {
  const literPerHome = 250; // Average daily consumption
  const costPerLiter = 3.5; // INR
  
  return {
    equivalentHomes: Math.floor(totalSaved / literPerHome),
    costSavings: totalSaved * costPerLiter,
    weeklyProjection: totalSaved * 7,
    monthlyProjection: totalSaved * 30
  };
};

// Example usage for demo:
const demoData = [
  { zone: 'Zone A', supplied: 1200, billed: 950, loss: 250 },
  { zone: 'Zone B', supplied: 800, billed: 720, loss: 80 },
  { zone: 'Zone C', supplied: 1500, billed: 1050, loss: 450 }
];

console.log('NRW Chart Data:', generateNRWChart(demoData));
console.log('Savings Calculation:', calculateSavings(5000));
 