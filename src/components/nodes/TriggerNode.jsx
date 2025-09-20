import React from 'react';
import { Handle, Position } from 'reactflow';
import { Play } from 'lucide-react';

const TriggerNode = ({ data, selected }) => {
  return (
    <div className={`px-4 py-3 bg-white rounded-lg border-2 transition-colors ${
      selected ? 'border-purple-500 shadow-lg' : 'border-gray-200'
    }`}>
      <div className="flex items-center space-x-2">
        <div className="p-2 bg-green-500 rounded-md">
          <Play size={16} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{data.label}</p>
          <p className="text-xs text-gray-500">{data.type}</p>
        </div>
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-green-500 !border-2 !border-white"
      />
    </div>
  );
};

export default TriggerNode;