import React from 'react'
import { Handle, Position } from 'reactflow'
import { 
  Play, 
  Clock, 
  Bot, 
  Mail, 
  Database, 
  GitBranch, 
  Webhook,
  Filter,
  Repeat,
  Box
} from 'lucide-react'

const iconMap = {
  Play,
  Clock,
  Bot,
  Mail,
  Database,
  GitBranch,
  Webhook,
  Filter,
  Repeat,
  Box
}

const CustomNode = ({ data, isConnectable }) => {
  const Icon = iconMap[data.icon] || Box

  return (
    <div className="px-4 py-2 shadow-lg rounded-lg bg-white/95 border border-white/20 backdrop-blur-sm min-w-[150px]">
      <div className="flex items-center space-x-2">
        <div className={`p-1.5 rounded ${data.color}`}>
          <Icon size={16} className="text-white" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-900">{data.label}</div>
          {data.config?.prompt && (
            <div className="text-xs text-gray-500 truncate max-w-[100px]">
              {data.config.prompt}
            </div>
          )}
        </div>
      </div>

      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="w-3 h-3 !bg-gray-400 !border-2 !border-white"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="w-3 h-3 !bg-gray-400 !border-2 !border-white"
      />
    </div>
  )
}

export default CustomNode