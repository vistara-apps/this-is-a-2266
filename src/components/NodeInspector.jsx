import React, { useState, useEffect } from 'react'
import { X, Save } from 'lucide-react'

const NodeInspector = ({ node, onClose, onUpdate }) => {
  const [config, setConfig] = useState(node.data.config || {})

  useEffect(() => {
    setConfig(node.data.config || {})
  }, [node])

  const handleSave = () => {
    onUpdate(node.id, { config })
    onClose()
  }

  const renderConfigFields = () => {
    switch (node.data.type) {
      case 'llm':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Prompt
              </label>
              <textarea
                value={config.prompt || ''}
                onChange={(e) => setConfig({ ...config, prompt: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white placeholder-white/50"
                rows={4}
                placeholder="Enter your prompt here..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Model
              </label>
              <select
                value={config.model || 'gpt-3.5-turbo'}
                onChange={(e) => setConfig({ ...config, model: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white"
              >
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Temperature
              </label>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={config.temperature || 0.7}
                onChange={(e) => setConfig({ ...config, temperature: parseFloat(e.target.value) })}
                className="w-full"
              />
              <span className="text-xs text-white/70">{config.temperature || 0.7}</span>
            </div>
          </div>
        )
      
      case 'email':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                To Email
              </label>
              <input
                type="email"
                value={config.to || ''}
                onChange={(e) => setConfig({ ...config, to: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white placeholder-white/50"
                placeholder="recipient@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Subject
              </label>
              <input
                type="text"
                value={config.subject || ''}
                onChange={(e) => setConfig({ ...config, subject: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white placeholder-white/50"
                placeholder="Email subject"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Message
              </label>
              <textarea
                value={config.message || ''}
                onChange={(e) => setConfig({ ...config, message: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white placeholder-white/50"
                rows={4}
                placeholder="Email content..."
              />
            </div>
          </div>
        )
      
      case 'api':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                URL
              </label>
              <input
                type="url"
                value={config.url || ''}
                onChange={(e) => setConfig({ ...config, url: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white placeholder-white/50"
                placeholder="https://api.example.com/endpoint"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Method
              </label>
              <select
                value={config.method || 'GET'}
                onChange={(e) => setConfig({ ...config, method: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Headers (JSON)
              </label>
              <textarea
                value={config.headers || '{}'}
                onChange={(e) => setConfig({ ...config, headers: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white placeholder-white/50"
                rows={3}
                placeholder='{"Authorization": "Bearer token"}'
              />
            </div>
          </div>
        )
      
      case 'schedule':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Schedule Type
              </label>
              <select
                value={config.scheduleType || 'cron'}
                onChange={(e) => setConfig({ ...config, scheduleType: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white"
              >
                <option value="cron">Cron Expression</option>
                <option value="interval">Interval</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                {config.scheduleType === 'cron' ? 'Cron Expression' : 'Interval (minutes)'}
              </label>
              <input
                type="text"
                value={config.schedule || ''}
                onChange={(e) => setConfig({ ...config, schedule: e.target.value })}
                className="w-full p-2 border border-white/20 rounded bg-white/10 text-white placeholder-white/50"
                placeholder={config.scheduleType === 'cron' ? '0 0 * * *' : '60'}
              />
            </div>
          </div>
        )
      
      default:
        return (
          <div className="text-white/70 text-sm">
            No configuration options available for this node type.
          </div>
        )
    }
  }

  return (
    <div className="absolute top-4 right-4 w-80 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 z-50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Configure Node</h3>
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>
      
      <div className="mb-4">
        <div className="text-white text-sm font-medium">{node.data.label}</div>
        <div className="text-white/60 text-xs">ID: {node.id}</div>
      </div>
      
      {renderConfigFields()}
      
      <div className="flex justify-end space-x-2 mt-6">
        <button
          onClick={onClose}
          className="px-3 py-1 text-white/70 hover:text-white transition-colors text-sm"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="flex items-center space-x-1 bg-primary text-white px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors"
        >
          <Save size={14} />
          <span>Save</span>
        </button>
      </div>
    </div>
  )
}

export default NodeInspector