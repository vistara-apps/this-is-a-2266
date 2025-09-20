import React from 'react'
import { Play, Settings, User } from 'lucide-react'

const Header = () => {
  return (
    <header className="glass-effect border-b border-white/20 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-white text-xl font-semibold">FlowForge AI</h1>
          <span className="text-white/70 text-sm">Visual Flow Builder</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors">
            <Play size={16} />
            <span>Deploy</span>
          </button>
          
          <button className="p-2 text-white/70 hover:text-white transition-colors">
            <Settings size={20} />
          </button>
          
          <button className="p-2 text-white/70 hover:text-white transition-colors">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header