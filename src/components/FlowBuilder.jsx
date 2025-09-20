import React, { useCallback, useRef, useState } from 'react'
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
} from 'reactflow'
import 'reactflow/dist/style.css'

import CustomNode from './nodes/CustomNode'
import NodeInspector from './NodeInspector'
import { generateId } from '../utils/helpers'

const nodeTypes = {
  custom: CustomNode,
}

const initialNodes = [
  {
    id: '1',
    type: 'custom',
    position: { x: 250, y: 100 },
    data: { 
      label: 'Manual Trigger', 
      type: 'manual',
      icon: 'Play',
      color: 'bg-green-500'
    },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 400, y: 200 },
    data: { 
      label: 'LLM Prompt', 
      type: 'llm',
      icon: 'Bot',
      color: 'bg-pink-500',
      config: {
        prompt: 'Analyze the input text and provide insights'
      }
    },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 550, y: 300 },
    data: { 
      label: 'Send Email', 
      type: 'email',
      icon: 'Mail',
      color: 'bg-orange-500'
    },
  },
]

const initialEdges = [
  { 
    id: 'e1-2', 
    source: '1', 
    target: '2',
    type: 'smoothstep',
    animated: true
  },
  { 
    id: 'e2-3', 
    source: '2', 
    target: '3',
    type: 'smoothstep',
    animated: true
  },
]

const FlowBuilder = () => {
  const reactFlowWrapper = useRef(null)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [reactFlowInstance, setReactFlowInstance] = useState(null)
  const [selectedNode, setSelectedNode] = useState(null)

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({
      ...params,
      type: 'smoothstep',
      animated: true
    }, eds)),
    [setEdges],
  )

  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event) => {
      event.preventDefault()

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect()
      const type = event.dataTransfer.getData('application/reactflow')

      if (typeof type === 'undefined' || !type) {
        return
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      })

      const nodeConfig = getNodeConfig(type)
      const newNode = {
        id: generateId(),
        type: 'custom',
        position,
        data: nodeConfig,
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [reactFlowInstance, setNodes],
  )

  const getNodeConfig = (type) => {
    const configs = {
      manual: { label: 'Manual Trigger', type: 'manual', icon: 'Play', color: 'bg-green-500' },
      schedule: { label: 'Schedule', type: 'schedule', icon: 'Clock', color: 'bg-blue-500' },
      webhook: { label: 'Webhook', type: 'webhook', icon: 'Webhook', color: 'bg-purple-500' },
      llm: { label: 'LLM Prompt', type: 'llm', icon: 'Bot', color: 'bg-pink-500' },
      'ai-analyze': { label: 'AI Analysis', type: 'ai-analyze', icon: 'Bot', color: 'bg-indigo-500' },
      email: { label: 'Send Email', type: 'email', icon: 'Mail', color: 'bg-orange-500' },
      database: { label: 'Database', type: 'database', icon: 'Database', color: 'bg-cyan-500' },
      api: { label: 'HTTP Request', type: 'api', icon: 'Webhook', color: 'bg-red-500' },
      condition: { label: 'Condition', type: 'condition', icon: 'GitBranch', color: 'bg-yellow-500' },
      filter: { label: 'Filter', type: 'filter', icon: 'Filter', color: 'bg-emerald-500' },
      loop: { label: 'Loop', type: 'loop', icon: 'Repeat', color: 'bg-violet-500' },
    }
    return configs[type] || { label: 'Unknown', type: 'unknown', icon: 'Box', color: 'bg-gray-500' }
  }

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node)
  }, [])

  const updateNodeData = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...newData } }
          : node
      )
    )
  }, [setNodes])

  return (
    <div className="w-full h-full" ref={reactFlowWrapper}>
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          className="bg-transparent"
        >
          <Controls className="bg-white/10 border-white/20" />
          <MiniMap 
            className="bg-white/10 border-white/20"
            nodeColor={(node) => {
              const colorClass = node.data?.color || 'bg-gray-500'
              const colorMap = {
                'bg-green-500': '#10b981',
                'bg-blue-500': '#3b82f6',
                'bg-purple-500': '#8b5cf6',
                'bg-pink-500': '#ec4899',
                'bg-indigo-500': '#6366f1',
                'bg-orange-500': '#f97316',
                'bg-cyan-500': '#06b6d4',
                'bg-red-500': '#ef4444',
                'bg-yellow-500': '#eab308',
                'bg-emerald-500': '#10b981',
                'bg-violet-500': '#8b5cf6',
                'bg-gray-500': '#6b7280',
              }
              return colorMap[colorClass] || '#6b7280'
            }}
          />
          <Background variant="dots" gap={20} size={1} color="rgba(255,255,255,0.2)" />
        </ReactFlow>
        
        {selectedNode && (
          <NodeInspector
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            onUpdate={updateNodeData}
          />
        )}
      </ReactFlowProvider>
    </div>
  )
}

export default FlowBuilder