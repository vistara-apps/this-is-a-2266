export const generateId = () => {
  return `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const validateFlowData = (flow) => {
  if (!flow.name || flow.name.trim() === '') {
    return { valid: false, error: 'Flow name is required' }
  }
  
  if (!flow.nodes || flow.nodes.length === 0) {
    return { valid: false, error: 'Flow must contain at least one node' }
  }
  
  return { valid: true }
}

export const calculateFlowCost = (executions) => {
  return executions.reduce((total, exec) => total + (exec.cost || 0), 0)
}

export const getNodeTypeColor = (type) => {
  const colorMap = {
    'manual': 'bg-green-500',
    'schedule': 'bg-blue-500',
    'webhook': 'bg-purple-500',
    'llm': 'bg-pink-500',
    'ai-analyze': 'bg-indigo-500',
    'email': 'bg-orange-500',
    'database': 'bg-cyan-500',
    'api': 'bg-red-500',
    'condition': 'bg-yellow-500',
    'filter': 'bg-emerald-500',
    'loop': 'bg-violet-500',
  }
  return colorMap[type] || 'bg-gray-500'
}