import React, { useState } from 'react'
import { 
  Layers, 
  Workflow, 
  Zap, 
  Search, 
  Settings,
  BarChart3,
  Clock,
  Bot,
  Mail,
  Database,
  GitBranch
} from 'lucide-react'
import NodePalette from './NodePalette'

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState('palette')

  const menuItems = [
    { id: 'palette', icon: Layers, label: 'Nodes' },
    { id: 'flows', icon: Workflow, label: 'Workflows' },
    { id: 'api', icon: Zap, label: 'APIs' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ]

  return (
    <div className="w-80 glass-effect border-r border-white/20 flex">
      {/* Navigation */}
      <div className="w-16 border-r border-white/20 flex flex-col items-center py-4 space-y-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`p-3 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-white/20 text-white'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
              title={item.label}
            >
              <Icon size={20} />
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        {activeTab === 'palette' && <NodePalette />}
        {activeTab === 'flows' && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold">My Workflows</h3>
            <div className="space-y-2">
              <div className="p-3 bg-white/10 rounded-lg">
                <div className="text-white text-sm">Customer Onboarding</div>
                <div className="text-white/60 text-xs">3 nodes • Active</div>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <div className="text-white text-sm">Email Campaign</div>
                <div className="text-white/60 text-xs">5 nodes • Draft</div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'analytics' && (
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Performance</h3>
            <div className="space-y-3">
              <div className="p-3 bg-white/10 rounded-lg">
                <div className="text-white/60 text-xs">Total Executions</div>
                <div className="text-white text-lg font-semibold">1,247</div>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <div className="text-white/60 text-xs">Success Rate</div>
                <div className="text-white text-lg font-semibold">98.5%</div>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <div className="text-white/60 text-xs">Monthly Cost</div>
                <div className="text-white text-lg font-semibold">$24.50</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar