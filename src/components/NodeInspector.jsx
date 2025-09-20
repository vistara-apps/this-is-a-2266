import React from 'react';
import { useFlow } from '../context/FlowContext';

const NodeInspector = () => {
  const { selectedNode, updateNodeData } = useFlow();

  if (!selectedNode) {
    return (
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-4">Inspector</h3>
        <p className="text-white/60 text-sm">Select a node to edit its properties</p>
      </div>
    );
  }

  const handleConfigChange = (key, value) => {
    updateNodeData(selectedNode.id, {
      config: { ...selectedNode.data.config, [key]: value }
    });
  };

  const renderConfigFields = () => {
    const config = selectedNode.data.config || {};
    const nodeType = selectedNode.data.type;

    switch (nodeType) {
      case 'llm':
        return (
          <>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Provider</label>
              <select
                value={config.provider || 'openai'}
                onChange={(e) => handleConfigChange('provider', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              >
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="google">Google</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Model</label>
              <select
                value={config.model || 'gpt-3.5-turbo'}
                onChange={(e) => handleConfigChange('model', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              >
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Prompt</label>
              <textarea
                value={config.prompt || ''}
                onChange={(e) => handleConfigChange('prompt', e.target.value)}
                placeholder="Enter your prompt here..."
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white h-24 resize-none"
              />
            </div>
          </>
        );

      case 'email':
        return (
          <>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">To</label>
              <input
                type="email"
                value={config.to || ''}
                onChange={(e) => handleConfigChange('to', e.target.value)}
                placeholder="recipient@example.com"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              />
            </div>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Subject</label>
              <input
                type="text"
                value={config.subject || ''}
                onChange={(e) => handleConfigChange('subject', e.target.value)}
                placeholder="Email subject"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              />
            </div>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Body</label>
              <textarea
                value={config.body || ''}
                onChange={(e) => handleConfigChange('body', e.target.value)}
                placeholder="Email content..."
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white h-24 resize-none"
              />
            </div>
          </>
        );

      case 'webhook':
        return (
          <>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">URL</label>
              <input
                type="url"
                value={config.url || ''}
                onChange={(e) => handleConfigChange('url', e.target.value)}
                placeholder="https://api.example.com/webhook"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              />
            </div>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Method</label>
              <select
                value={config.method || 'POST'}
                onChange={(e) => handleConfigChange('method', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
          </>
        );

      case 'condition':
        return (
          <>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Operator</label>
              <select
                value={config.operator || 'equals'}
                onChange={(e) => handleConfigChange('operator', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              >
                <option value="equals">Equals</option>
                <option value="not_equals">Not Equals</option>
                <option value="contains">Contains</option>
                <option value="greater_than">Greater Than</option>
                <option value="less_than">Less Than</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-white text-sm font-medium mb-2">Value</label>
              <input
                type="text"
                value={config.value || ''}
                onChange={(e) => handleConfigChange('value', e.target.value)}
                placeholder="Comparison value"
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
              />
            </div>
          </>
        );

      default:
        return (
          <p className="text-white/60 text-sm">No configuration options available for this node type.</p>
        );
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold text-white mb-4">Inspector</h3>
      
      <div className="mb-6">
        <h4 className="text-sm font-medium text-white/80 mb-2">Node Details</h4>
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-white text-sm font-medium">{selectedNode.data.label}</p>
          <p className="text-white/60 text-xs">ID: {selectedNode.id}</p>
          <p className="text-white/60 text-xs">Type: {selectedNode.data.type}</p>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-white/80 mb-3">Configuration</h4>
        {renderConfigFields()}
      </div>
    </div>
  );
};

export default NodeInspector;