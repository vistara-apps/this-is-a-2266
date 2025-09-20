import React from 'react';
import { Handle, Position } from 'reactflow';
import { Brain } from 'lucide-react';

const LLMNode = ({ data, selected }) => {
  const config = data.config || {};
  
  return (
    <div className={`px-4 py-3 bg-white rounded-lg border-2 transition-colors min-w-[200px] ${
      selected ? 'border-purple-500 shadow-lg' : 'border-gray-200'
    }`}>
      <div className="flex items-center space-x-2 mb-2">
        <div className="p-2 bg-purple-500 rounded-md">
          <Brain size={16} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{data.label}</p>
          <p className="text-xs text-gray-500">{config.provider} • {config.model}</p>
        </div>
      </div>
      
      {config.prompt && (
        <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600 max-w-[180px] truncate">
          {config.prompt}
        </div>
      )}
      
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-purple-500 !border-2 !border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-purple-500 !border-2 !border-white"
      />
    </div>
  );
};

export default LLMNode;