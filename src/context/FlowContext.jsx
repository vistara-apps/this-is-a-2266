import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const FlowContext = createContext();

export const useFlow = () => {
  const context = useContext(FlowContext);
  if (!context) {
    throw new Error('useFlow must be used within FlowProvider');
  }
  return context;
};

const initialNodes = [
  {
    id: '1',
    type: 'trigger',
    position: { x: 250, y: 100 },
    data: { label: 'Start', type: 'Manual Trigger' },
  },
];

const initialEdges = [];

export const FlowProvider = ({ children }) => {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [isDeployed, setIsDeployed] = useState(false);
  const [executions, setExecutions] = useState([]);
  const [flows, setFlows] = useState([
    {
      id: '1',
      name: 'My First Flow',
      description: 'A simple automation flow',
      nodes: initialNodes,
      edges: initialEdges,
      isDeployed: false,
      createdAt: new Date().toISOString(),
    }
  ]);
  const [currentFlowId, setCurrentFlowId] = useState('1');

  const addNode = useCallback((nodeType, position) => {
    const newNode = {
      id: uuidv4(),
      type: nodeType,
      position,
      data: {
        label: getNodeLabel(nodeType),
        type: nodeType,
        config: getDefaultConfig(nodeType),
      },
    };
    setNodes((nds) => [...nds, newNode]);
  }, []);

  const updateNodeData = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...newData } }
          : node
      )
    );
  }, []);

  const deployFlow = useCallback(() => {
    setIsDeployed(true);
    // Simulate deployment
    setTimeout(() => {
      const execution = {
        id: uuidv4(),
        flowId: currentFlowId,
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + Math.random() * 5000).toISOString(),
        status: Math.random() > 0.2 ? 'success' : 'failed',
        logs: ['Flow started', 'Processing nodes...', 'Flow completed'],
        cost: (Math.random() * 0.1).toFixed(4),
      };
      setExecutions((prev) => [execution, ...prev]);
    }, 2000);
  }, [currentFlowId]);

  const executeFlow = useCallback(async () => {
    if (!isDeployed) {
      alert('Please deploy the flow first');
      return;
    }

    const execution = {
      id: uuidv4(),
      flowId: currentFlowId,
      startTime: new Date().toISOString(),
      status: 'running',
      logs: ['Flow execution started...'],
      cost: 0,
    };

    setExecutions((prev) => [execution, ...prev]);

    // Simulate execution
    setTimeout(() => {
      const completedExecution = {
        ...execution,
        endTime: new Date().toISOString(),
        status: Math.random() > 0.15 ? 'success' : 'failed',
        logs: [
          'Flow execution started...',
          'Trigger node executed',
          'LLM node processing...',
          'Action node executed',
          'Flow completed successfully'
        ],
        cost: (Math.random() * 0.05 + 0.01).toFixed(4),
      };

      setExecutions((prev) =>
        prev.map((exec) => exec.id === execution.id ? completedExecution : exec)
      );
    }, 3000);
  }, [isDeployed, currentFlowId]);

  return (
    <FlowContext.Provider
      value={{
        nodes,
        edges,
        setNodes,
        setEdges,
        selectedNode,
        setSelectedNode,
        addNode,
        updateNodeData,
        isDeployed,
        deployFlow,
        executeFlow,
        executions,
        flows,
        currentFlowId,
      }}
    >
      {children}
    </FlowContext.Provider>
  );
};

function getNodeLabel(nodeType) {
  const labels = {
    trigger: 'Trigger',
    action: 'Action',
    logic: 'Logic',
    llm: 'LLM',
    email: 'Send Email',
    webhook: 'Webhook',
    condition: 'Condition',
  };
  return labels[nodeType] || 'Node';
}

function getDefaultConfig(nodeType) {
  const configs = {
    trigger: { triggerType: 'manual' },
    llm: { provider: 'openai', model: 'gpt-3.5-turbo', prompt: '' },
    email: { to: '', subject: '', body: '' },
    webhook: { url: '', method: 'POST', headers: {} },
    condition: { operator: 'equals', value: '' },
    action: { actionType: 'log' },
  };
  return configs[nodeType] || {};
}