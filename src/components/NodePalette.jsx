import React from 'react'
import { 
  Play, 
  Clock, 
  Bot, 
  Mail, 
  Database, 
  GitBranch, 
  Webhook,
  Filter,
  Repeat
} from 'lucide-react'

const NodePalette = () => {
  const nodeTypes = [
    {
      category: 'Triggers',
      nodes: [
        { type: 'manual', icon: Play, label: 'Manual Trigger', color: 'bg-green-500' },
        { type: 'schedule', icon: Clock, label: 'Schedule', color: 'bg-blue-500' },
        { type: 'webhook', icon: Webhook, label: 'Webhook', color: 'bg-purple-500' }
      ]
    },
    {
      category: 'AI & LLM',
      nodes: [
        { type: 'llm', icon: Bot, label: 'LLM Prompt', color: 'bg-pink-500' },
        { type: 'ai-analyze', icon: Bot, label: 'AI Analysis', color: 'bg-indigo-500' }
      ]
    },
    {
      category: 'Actions',
      nodes: [
        { type: 'email', icon: Mail, label: 'Send Email', color: 'bg-orange-500' },
        { type: 'database', icon: Database, label: 'Database', color: 'bg-cyan-500' },
        { type: 'api', icon: Webhook, label: 'HTTP Request', color: 'bg-red-500' }
      ]
    },
    {
      category: 'Logic',
      nodes: [
        { type: 'condition', icon: GitBranch, label: 'Condition', color: 'bg-yellow-500' },
        { type: 'filter', icon: Filter, label: 'Filter', color: 'bg-emerald-500' },
        { type: 'loop', icon: Repeat, label: 'Loop', color: 'bg-violet-500' }
      ]
    }
  ]

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="space-y-6">
      <h3 className="text-white font-semibold">Node Palette</h3>
      
      {nodeTypes.map((category) => (
        <div key={category.category} className="space-y-2">
          <h4 className="text-white/80 text-sm font-medium">{category.category}</h4>
          <div className="space-y-1">
            {category.nodes.map((node) => {
              const Icon = node.icon
              return (
                <div
                  key={node.type}
                  className="flex items-center space-x-3 p-2 bg-white/10 rounded-lg cursor-move hover:bg-white/20 transition-colors"
                  draggable
                  onDragStart={(event) => onDragStart(event, node.type)}
                >
                  <div className={`p-1.5 rounded ${node.color}`}>
                    <Icon size={14} className="text-white" />
                  </div>
                  <span className="text-white text-sm">{node.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default NodePalette