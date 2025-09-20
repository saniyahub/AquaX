import  { CheckCircle, Clock, Star, Zap } from 'lucide-react';

const roadmapData = {
  core: [
    {
      module: 'NRW Detection Dashboard',
      purpose: 'Real-time monitoring and analysis of non-revenue water losses',
      features: [
        'AI-powered anomaly detection',
        'Flow & pressure monitoring',
        'Regional loss analysis',
        'Predictive maintenance alerts'
      ],
      userRoles: ['Water Authority', 'Technicians'],
      impact: 'Reduces water losses by 30% through early detection',
      priority: 'must-have',
      status: 'implemented'
    }
  ],
  complementary: [
    {
      module: 'Consumer Awareness App',
      purpose: 'Gamified water conservation education and engagement',
      features: [
        'Personal water savings tracking',
        'Conservation tips & challenges',
        'Community leaderboards',
        'Achievement badges'
      ],
      userRoles: ['Citizens', 'Households'],
      impact: 'Increases conservation awareness by 40%',
      priority: 'must-have',
      status: 'implemented'
    }
  ],
  engagement: [
    {
      module: 'Alert & Reporting System',
      purpose: 'Crowd-sourced leak detection and rapid response',
      features: [
        'Citizen reporting portal',
        'Real-time alert notifications',
        'Response team dispatch',
        'Issue tracking & resolution'
      ],
      userRoles: ['Citizens', 'Authority', 'Emergency Teams'],
      impact: 'Reduces response time from 24hrs to 2hrs',
      priority: 'must-have',
      status: 'implemented'
    }
  ],
  bonus: [
    {
      module: 'Savings Meter',
      purpose: 'Quantify economic and environmental impact',
      features: [
        'Cost savings calculator',
        'Environmental impact metrics',
        'ROI visualization',
        'Carbon footprint reduction'
      ],
      userRoles: ['Authorities', 'Policy Makers'],
      impact: 'Demonstrates $2M annual savings potential',
      priority: 'nice-to-have',
      status: 'planned'
    },
    {
      module: 'Night Mode Analytics',
      purpose: 'Specialized monitoring for minimal consumption periods',
      features: [
        'Baseline flow analysis',
        'Theft detection algorithms',
        'Automated shutoff triggers',
        'Forensic data logging'
      ],
      userRoles: ['Water Authority', 'Security Teams'],
      impact: 'Detects 95% of unauthorized usage',
      priority: 'nice-to-have',
      status: 'planned'
    },
    {
      module: 'Predictive AI Engine',
      purpose: 'Machine learning for proactive water management',
      features: [
        'Demand forecasting',
        'Pipe failure prediction',
        'Optimization recommendations',
        'Weather correlation analysis'
      ],
      userRoles: ['Water Authority', 'Engineers'],
      impact: 'Prevents 80% of catastrophic failures',
      priority: 'nice-to-have',
      status: 'concept'
    }
  ]
};

export default function Roadmap() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'implemented': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'planned': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'concept': return <Star className="w-5 h-5 text-blue-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    return priority === 'must-have' 
      ? 'bg-red-100 text-red-800 border-red-200' 
      : 'bg-blue-100 text-blue-800 border-blue-200';
  };

  const renderModuleSection = (title: string, modules: any[], icon: any) => {
    const Icon = icon;
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center text-gray-800">
          <Icon className="w-6 h-6 mr-2 text-water-600" />
          {title}
        </h2>
        {modules.map((module, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{module.module}</h3>
                  {getStatusIcon(module.status)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityBadge(module.priority)}`}>
                    {module.priority.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{module.purpose}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Key Features</h4>
                <ul className="space-y-1">
                  {module.features.map((feature: string, idx: number) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1.5 h-1.5 bg-water-500 rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">User Roles</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {module.userRoles.map((role: string, idx: number) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
              <p className="text-green-800 font-medium text-sm">
                <Zap className="w-4 h-4 inline mr-1" />
                Expected Impact: {module.impact}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-water-500 to-blue-600 text-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-4">AquaX Development Roadmap</h1>
        <p className="text-lg opacity-90">
          A comprehensive water management platform addressing NRW detection, consumer awareness, and community engagement
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 p-4 rounded-lg text-center">
            <p className="text-2xl font-bold">4</p>
            <p className="text-sm opacity-90">Core Modules</p>
          </div>
          <div className="bg-white/10 p-4 rounded-lg text-center">
            <p className="text-2xl font-bold">25%</p>
            <p className="text-sm opacity-90">NRW Reduction Target</p>
          </div>
          <div className="bg-white/10 p-4 rounded-lg text-center">
            <p className="text-2xl font-bold">$2M</p>
            <p className="text-sm opacity-90">Annual Savings Potential</p>
          </div>
        </div>
      </div>

      {renderModuleSection('Core Modules', roadmapData.core, CheckCircle)}
      {renderModuleSection('Complementary Modules', roadmapData.complementary, Star)}
      {renderModuleSection('Engagement Features', roadmapData.engagement, Zap)}
      {renderModuleSection('Bonus Wow Factors', roadmapData.bonus, Clock)}

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">Hackathon Strategy</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-yellow-700">
          <div>
            <h4 className="font-medium mb-2">Technical Excellence</h4>
            <ul className="text-sm space-y-1">
              <li>• Simulated real-time data streams</li>
              <li>• AI-powered anomaly detection</li>
              <li>• Responsive dashboards</li>
              <li>• Scalable architecture</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Judge Appeal Factors</h4>
            <ul className="text-sm space-y-1">
              <li>• Clear problem-solution fit</li>
              <li>• Quantified impact metrics</li>
              <li>• User-centric design</li>
              <li>• Scalability demonstration</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
 