import React from 'react';
import { Handle, Position } from 'reactflow';
import { Zap, Mail, Webhook } from 'lucide-react';

const ActionNode = ({ data, selected }) => {
  const getIcon = () => {
    switch (data.type) {
      case 'email':
        return Mail;
      case 'webhook':
        return Webhook;
      default:
        return Zap;
    }
  };

  const getColor = () => {
    switch (data.type) {
      case 'email':
        return 'bg-blue-500';
      case 'webhook':
        return 'bg-orange-500';
      default:
        return 'bg-yellow-500';
    }
  };

  const Icon = getIcon();

  return (
    <div className={`px-4 py-3 bg-white rounded-lg border-2 transition-colors ${
      selected ? 'border-purple-500 shadow-lg' : 'border-gray-200'
    }`}>
      <div className="flex items-center space-x-2">
        <div className={`p-2 ${getColor()} rounded-md`}>
          <Icon size={16} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{data.label}</p>
          <p className="text-xs text-gray-500">{data.type}</p>
        </div>
      </div>
      
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-gray-400 !border-2 !border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-gray-400 !border-2 !border-white"
      />
    </div>
  );
};

export default ActionNode;