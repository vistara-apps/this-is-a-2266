import React from 'react';
import { Handle, Position } from 'reactflow';
import { GitBranch } from 'lucide-react';

const LogicNode = ({ data, selected }) => {
  const config = data.config || {};
  
  return (
    <div className={`px-4 py-3 bg-white rounded-lg border-2 transition-colors ${
      selected ? 'border-purple-500 shadow-lg' : 'border-gray-200'
    }`}>
      <div className="flex items-center space-x-2">
        <div className="p-2 bg-red-500 rounded-md">
          <GitBranch size={16} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{data.label}</p>
          <p className="text-xs text-gray-500">
            {config.operator && config.value ? `${config.operator} "${config.value}"` : data.type}
          </p>
        </div>
      </div>
      
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-red-500 !border-2 !border-white"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-red-500 !border-2 !border-white"
        style={{ top: '30%' }}
        id="true"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-red-500 !border-2 !border-white"
        style={{ top: '70%' }}
        id="false"
      />
    </div>
  );
};

export default LogicNode;