import React from 'react';
import { useFlow } from '../context/FlowContext';
import { Clock, CheckCircle, XCircle, DollarSign } from 'lucide-react';

const Analytics = () => {
  const { executions, isDeployed } = useFlow();

  const totalExecutions = executions.length;
  const successfulExecutions = executions.filter(exec => exec.status === 'success').length;
  const failedExecutions = executions.filter(exec => exec.status === 'failed').length;
  const totalCost = executions.reduce((sum, exec) => sum + parseFloat(exec.cost || 0), 0);

  const successRate = totalExecutions > 0 ? (successfulExecutions / totalExecutions * 100).toFixed(1) : 0;

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold text-white mb-4">Analytics</h3>
      
      {!isDeployed && (
        <div className="mb-6 p-4 bg-orange-500/20 border border-orange-500/30 rounded-lg">
          <p className="text-orange-200 text-sm">Deploy your flow to see analytics data.</p>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock size={16} className="text-blue-400" />
            <span className="text-white/80 text-sm">Total Runs</span>
          </div>
          <p className="text-2xl font-bold text-white">{totalExecutions}</p>
        </div>

        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle size={16} className="text-green-400" />
            <span className="text-white/80 text-sm">Success Rate</span>
          </div>
          <p className="text-2xl font-bold text-white">{successRate}%</p>
        </div>

        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <XCircle size={16} className="text-red-400" />
            <span className="text-white/80 text-sm">Failed</span>
          </div>
          <p className="text-2xl font-bold text-white">{failedExecutions}</p>
        </div>

        <div className="bg-white/10 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <DollarSign size={16} className="text-yellow-400" />
            <span className="text-white/80 text-sm">Total Cost</span>
          </div>
          <p className="text-2xl font-bold text-white">${totalCost.toFixed(4)}</p>
        </div>
      </div>

      {/* Recent Executions */}
      <div>
        <h4 className="text-sm font-medium text-white/80 mb-3">Recent Executions</h4>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {executions.length === 0 ? (
            <p className="text-white/60 text-sm">No executions yet. Run your flow to see results.</p>
          ) : (
            executions.map((execution) => (
              <div
                key={execution.id}
                className="bg-white/10 rounded-lg p-3 border border-white/20"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {execution.status === 'success' && <CheckCircle size={16} className="text-green-400" />}
                    {execution.status === 'failed' && <XCircle size={16} className="text-red-400" />}
                    {execution.status === 'running' && <Clock size={16} className="text-blue-400" />}
                    <span className="text-white text-sm font-medium capitalize">{execution.status}</span>
                  </div>
                  <span className="text-white/60 text-xs">
                    {new Date(execution.startTime).toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-white/60">
                  <span>Cost: ${execution.cost || '0.0000'}</span>
                  {execution.endTime && (
                    <span>
                      Duration: {Math.round((new Date(execution.endTime) - new Date(execution.startTime)) / 1000)}s
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;