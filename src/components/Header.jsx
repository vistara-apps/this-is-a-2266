import React from 'react';
import { Play, Settings, Deploy, BarChart3 } from 'lucide-react';
import { useFlow } from '../context/FlowContext';

const Header = () => {
  const { deployFlow, executeFlow, isDeployed } = useFlow();

  return (
    <header className="glassmorphism border-b border-white/20 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-bold text-white">FlowForge AI</h1>
        <span className="text-sm text-white/70">Visual Flow Builder</span>
      </div>
      
      <div className="flex items-center space-x-3">
        <button
          onClick={executeFlow}
          className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          <Play size={16} />
          <span>Run</span>
        </button>
        
        <button
          onClick={deployFlow}
          className={`flex items-center space-x-2 px-4 py-2 ${
            isDeployed 
              ? 'bg-blue-600 hover:bg-blue-700' 
              : 'bg-orange-600 hover:bg-orange-700'
          } text-white rounded-lg transition-colors`}
        >
          <Deploy size={16} />
          <span>{isDeployed ? 'Deployed' : 'Deploy'}</span>
        </button>

        <button className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;