import { executeLLMNode } from './llmService'
import useFlowStore from '../store/useFlowStore'

export class FlowExecutor {
  constructor(flow) {
    this.flow = flow
    this.executionId = `exec-${Date.now()}`
    this.results = new Map()
    this.store = useFlowStore.getState()
  }

  async execute() {
    try {
      this.store.addExecution({
        executionId: this.executionId,
        flowId: this.flow.flowId,
        status: 'running'
      })

      // Find trigger nodes
      const triggerNodes = this.flow.nodes.filter(node => 
        ['manual', 'schedule', 'webhook'].includes(node.data.type)
      )

      if (triggerNodes.length === 0) {
        throw new Error('No trigger node found in flow')
      }

      // Execute from trigger node
      for (const triggerNode of triggerNodes) {
        await this.executeNode(triggerNode)
      }

      this.store.updateExecution(this.executionId, {
        status: 'completed',
        endTime: new Date().toISOString(),
        results: Object.fromEntries(this.results)
      })

      return {
        success: true,
        executionId: this.executionId,
        results: Object.fromEntries(this.results)
      }
    } catch (error) {
      this.store.updateExecution(this.executionId, {
        status: 'failed',
        endTime: new Date().toISOString(),
        error: error.message
      })

      return {
        success: false,
        error: error.message,
        executionId: this.executionId
      }
    }
  }

  async executeNode(node) {
    try {
      let result

      switch (node.data.type) {
        case 'manual':
          result = { triggered: true, timestamp: new Date().toISOString() }
          break

        case 'llm':
          result = await executeLLMNode(node.data)
          break

        case 'email':
          result = await this.executeEmailNode(node.data)
          break

        case 'api':
          result = await this.executeApiNode(node.data)
          break

        case 'condition':
          result = await this.executeConditionNode(node.data)
          break

        default:
          result = { 
            success: true, 
            message: `Node type ${node.data.type} executed`,
            timestamp: new Date().toISOString()
          }
      }

      this.results.set(node.id, result)

      // Execute connected nodes
      const connectedNodes = this.getConnectedNodes(node.id)
      for (const connectedNode of connectedNodes) {
        await this.executeNode(connectedNode)
      }

      return result
    } catch (error) {
      const errorResult = {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      }
      this.results.set(node.id, errorResult)
      throw error
    }
  }

  async executeEmailNode(nodeData) {
    // Simulate email sending
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: `Email sent to ${nodeData.config?.to || 'recipient'}`,
          cost: 0.001,
          timestamp: new Date().toISOString()
        })
      }, 1000)
    })
  }

  async executeApiNode(nodeData) {
    try {
      const { config } = nodeData
      const { url, method = 'GET', headers = '{}' } = config

      if (!url) {
        throw new Error('URL is required for API node')
      }

      // Parse headers
      let parsedHeaders = {}
      try {
        parsedHeaders = JSON.parse(headers)
      } catch (e) {
        console.warn('Invalid headers JSON, using empty headers')
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...parsedHeaders
        }
      })

      const data = await response.json()

      return {
        success: true,
        output: data,
        status: response.status,
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      }
    }
  }

  async executeConditionNode(nodeData) {
    // Simulate condition evaluation
    return {
      success: true,
      condition: true,
      message: 'Condition evaluated',
      timestamp: new Date().toISOString()
    }
  }

  getConnectedNodes(nodeId) {
    // Find nodes connected to this node via edges
    const connectedEdges = this.flow.edges.filter(edge => edge.source === nodeId)
    return connectedEdges
      .map(edge => this.flow.nodes.find(node => node.id === edge.target))
      .filter(Boolean)
  }
}

export const executeFlow = async (flow) => {
  const executor = new FlowExecutor(flow)
  return await executor.execute()
}