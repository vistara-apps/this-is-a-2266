import React from 'react';
import { Play, Zap, Brain, GitBranch, Mail, Webhook } from 'lucide-react';
import { useFlow } from '../context/FlowContext';

const NodePalette = () => {
  const { addNode } = useFlow();

  const nodeCategories = [
    {
      title: 'Triggers',
      nodes: [
        { type: 'trigger', icon: Play, label: 'Manual Trigger', color: 'bg-green-500' },
      ],
    },
    {
      title: 'AI & LLM',
      nodes: [
        { type: 'llm', icon: Brain, label: 'LLM Node', color: 'bg-purple-500' },
      ],
    },
    {
      title: 'Actions',
      nodes: [
        { type: 'email', icon: Mail, label: 'Send Email', color: 'bg-blue-500' },
        { type: 'webhook', icon: Webhook, label: 'Webhook', color: 'bg-orange-500' },
        { type: 'action', icon: Zap, label: 'Custom Action', color: 'bg-yellow-500' },
      ],
    },
    {
      title: 'Logic',
      nodes: [
        { type: 'condition', icon: GitBranch, label: 'Condition', color: 'bg-red-500' },
        { type: 'logic', icon: GitBranch, label: 'Logic Gate', color: 'bg-pink-500' },
      ],
    },
  ];

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleNodeClick = (nodeType) => {
    // Add node at a random position for now
    const position = {
      x: Math.random() * 400 + 100,
      y: Math.random() * 400 + 100,
    };
    addNode(nodeType, position);
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold text-white mb-4">Node Palette</h3>
      
      {nodeCategories.map((category) => (
        <div key={category.title} className="mb-6">
          <h4 className="text-sm font-medium text-white/80 mb-3">{category.title}</h4>
          <div className="space-y-2">
            {category.nodes.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.type}
                  draggable
                  onDragStart={(e) => onDragStart(e, node.type)}
                  onClick={() => handleNodeClick(node.type)}
                  className="flex items-center space-x-3 p-3 bg-white/10 hover:bg-white/20 rounded-lg cursor-move transition-colors"
                >
                  <div className={`p-2 ${node.color} rounded-md`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <span className="text-white text-sm font-medium">{node.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default NodePalette;