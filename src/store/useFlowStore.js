import { create } from 'zustand'

const useFlowStore = create((set, get) => ({
  // Flow data
  flows: [],
  currentFlow: null,
  
  // User data
  user: {
    id: 'user-1',
    email: 'user@example.com',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString(),
  },
  
  // Execution history
  executions: [],
  
  // Actions
  createFlow: (flowData) => set((state) => ({
    flows: [...state.flows, {
      flowId: `flow-${Date.now()}`,
      userId: state.user.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeployed: false,
      version: 1,
      ...flowData
    }]
  })),
  
  updateFlow: (flowId, updates) => set((state) => ({
    flows: state.flows.map(flow =>
      flow.flowId === flowId
        ? { ...flow, ...updates, updatedAt: new Date().toISOString() }
        : flow
    )
  })),
  
  deleteFlow: (flowId) => set((state) => ({
    flows: state.flows.filter(flow => flow.flowId !== flowId)
  })),
  
  setCurrentFlow: (flow) => set({ currentFlow: flow }),
  
  addExecution: (execution) => set((state) => ({
    executions: [...state.executions, {
      executionId: `exec-${Date.now()}`,
      startTime: new Date().toISOString(),
      status: 'running',
      ...execution
    }]
  })),
  
  updateExecution: (executionId, updates) => set((state) => ({
    executions: state.executions.map(exec =>
      exec.executionId === executionId
        ? { ...exec, ...updates }
        : exec
    )
  })),
}))

export default useFlowStore