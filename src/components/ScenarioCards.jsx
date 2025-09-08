import React from 'react';
import { Shield, Home, Briefcase, ShoppingCart, Car, Heart, DollarSign } from 'lucide-react';

const scenarios = [
  {
    id: 'police',
    title: 'Police Encounters',
    description: 'Know your rights during traffic stops, searches, and arrests',
    icon: Shield,
    price: 'Free',
    keywords: ['police', 'arrest', 'search', 'traffic stop', 'miranda rights']
  },
  {
    id: 'housing',
    title: 'Housing Rights',
    description: 'Landlord disputes, evictions, and tenant protections',
    icon: Home,
    price: '$1',
    keywords: ['landlord', 'eviction', 'rent', 'deposit', 'repairs']
  },
  {
    id: 'workplace',
    title: 'Workplace Rights',
    description: 'Employment law, harassment, and wage disputes',
    icon: Briefcase,
    price: '$1',
    keywords: ['employment', 'harassment', 'wages', 'discrimination', 'overtime']
  },
  {
    id: 'consumer',
    title: 'Consumer Protection',
    description: 'Fraud, warranties, and purchase disputes',
    icon: ShoppingCart,
    price: '$1',
    keywords: ['fraud', 'warranty', 'refund', 'scam', 'purchase']
  },
  {
    id: 'traffic',
    title: 'Traffic & DUI',
    description: 'Traffic violations, licenses, and DUI proceedings',
    icon: Car,
    price: '$1',
    keywords: ['traffic ticket', 'dui', 'license', 'driving', 'vehicle']
  },
  {
    id: 'family',
    title: 'Family Law',
    description: 'Divorce, custody, and domestic relations',
    icon: Heart,
    price: '$5',
    keywords: ['divorce', 'custody', 'marriage', 'child support', 'domestic']
  }
];

export function ScenarioCards({ onSelectScenario }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 text-center">
        Common Situations
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;
          const isFree = scenario.price === 'Free';
          
          return (
            <div
              key={scenario.id}
              onClick={() => onSelectScenario(scenario)}
              className="glass-card rounded-lg p-6 hover:shadow-glow transition-all duration-300 cursor-pointer group transform hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center group-hover:animate-pulse">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  isFree 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                }`}>
                  {scenario.price}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold mb-2 text-text-primary group-hover:gradient-text transition-all duration-300">
                {scenario.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {scenario.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}