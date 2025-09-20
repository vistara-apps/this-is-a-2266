import React, { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  ConnectionLineType,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useFlow } from '../context/FlowContext';
import TriggerNode from './nodes/TriggerNode';
import ActionNode from './nodes/ActionNode';
import LLMNode from './nodes/LLMNode';
import LogicNode from './nodes/LogicNode';

const nodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
  llm: LLMNode,
  logic: LogicNode,
  email: ActionNode,
  webhook: ActionNode,
  condition: LogicNode,
};

const FlowCanvas = () => {
  const { nodes, edges, setNodes, setEdges, setSelectedNode } = useFlow();

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => nds.map(node => {
      const change = changes.find(c => c.id === node.id);
      if (change) {
        return { ...node, ...change };
      }
      return node;
    })),
    [setNodes]
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => eds.map(edge => {
      const change = changes.find(c => c.id === edge.id);
      if (change) {
        return { ...edge, ...change };
      }
      return edge;
    })),
    [setEdges]
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, type: 'smoothstep' }, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback(
    (event, node) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        fitView
        className="bg-transparent"
      >
        <Background color="#ffffff33" gap={20} />
        <Controls className="bg-white/10 backdrop-blur-sm border border-white/20" />
        <MiniMap 
          className="bg-white/10 backdrop-blur-sm border border-white/20"
          nodeColor="#8b5cf6"
        />
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;