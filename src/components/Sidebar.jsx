import React from 'react';
import { Layers, Settings, BarChart3, Workflow } from 'lucide-react';
import NodePalette from './NodePalette';
import NodeInspector from './NodeInspector';
import Analytics from './Analytics';

const Sidebar = ({ view, onViewChange }) => {
  const sidebarItems = [
    { id: 'palette', icon: Layers, label: 'Nodes' },
    { id: 'inspector', icon: Settings, label: 'Inspector' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'flows', icon: Workflow, label: 'Flows' },
  ];

  const renderContent = () => {
    switch (view) {
      case 'palette':
        return <NodePalette />;
      case 'inspector':
        return <NodeInspector />;
      case 'analytics':
        return <Analytics />;
      case 'flows':
        return <div className="p-4 text-white">Flows management coming soon...</div>;
      default:
        return <NodePalette />;
    }
  };

  return (
    <div className="w-80 glassmorphism border-r border-white/20 flex">
      {/* Sidebar Navigation */}
      <div className="w-16 border-r border-white/20 flex flex-col items-center py-4 space-y-4">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`p-3 rounded-lg transition-colors ${
                view === item.id
                  ? 'bg-white/20 text-white'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
              title={item.label}
            >
              <Icon size={20} />
            </button>
          );
        })}
      </div>

      {/* Sidebar Content */}
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default Sidebar;