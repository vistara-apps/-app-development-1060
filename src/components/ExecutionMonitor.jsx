import React, { useState } from 'react'
import { 
  Play, 
  Pause, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Filter,
  Download
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const ExecutionMonitor = ({ workflows }) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState('all')
  const [timeRange, setTimeRange] = useState('24h')

  // Mock execution data
  const executions = [
    {
      id: 'exec_1',
      workflowId: '1',
      workflowName: 'Customer Support Bot',
      status: 'completed',
      startTime: '2024-01-20 14:30:00',
      duration: '2.3s',
      cost: '$0.023',
      nodes: 5,
      success: true
    },
    {
      id: 'exec_2', 
      workflowId: '1',
      workflowName: 'Customer Support Bot',
      status: 'failed',
      startTime: '2024-01-20 14:25:00',
      duration: '1.8s',
      cost: '$0.015',
      nodes: 3,
      success: false,
      error: 'API rate limit exceeded'
    },
    {
      id: 'exec_3',
      workflowId: '2',
      workflowName: 'Content Generator',
      status: 'running',
      startTime: '2024-01-20 14:32:00',
      duration: '5.2s',
      cost: '$0.045',
      nodes: 7,
      success: null
    }
  ]

  // Mock performance data
  const performanceData = [
    { time: '00:00', executions: 12, success: 11, failed: 1 },
    { time: '04:00', executions: 8, success: 8, failed: 0 },
    { time: '08:00', executions: 25, success: 23, failed: 2 },
    { time: '12:00', executions: 35, success: 32, failed: 3 },
    { time: '16:00', executions: 28, success: 26, failed: 2 },
    { time: '20:00', executions: 15, success: 14, failed: 1 },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-400" />
      case 'running':
        return <Clock className="w-4 h-4 text-yellow-400" />
      default:
        return <Clock className="w-4 h-4 text-text-secondary" />
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      completed: 'bg-green-100 text-green-800 bg-opacity-20',
      failed: 'bg-red-100 text-red-800 bg-opacity-20',
      running: 'bg-yellow-100 text-yellow-800 bg-opacity-20'
    }
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status}
      </span>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Execution Monitor</h1>
            <p className="text-text-secondary mt-1">Track workflow performance and execution history</p>
          </div>
          <div className="flex items-center space-x-3">
            <select 
              value={selectedWorkflow}
              onChange={(e) => setSelectedWorkflow(e.target.value)}
              className="bg-surface border border-gray-600 rounded-md px-3 py-2 text-text-primary"
            >
              <option value="all">All Workflows</option>
              {workflows.map(workflow => (
                <option key={workflow.id} value={workflow.id}>{workflow.name}</option>
              ))}
            </select>
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-surface border border-gray-600 rounded-md px-3 py-2 text-text-primary"
            >
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
            <button className="btn-secondary flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card mb-8">
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">Execution Performance</h2>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-text-secondary">Success</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <span className="text-text-secondary">Failed</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(55 65 81)" />
              <XAxis dataKey="time" stroke="rgb(156 163 175)" />
              <YAxis stroke="rgb(156 163 175)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(220 25% 20%)',
                  border: '1px solid rgb(55 65 81)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="success" 
                stroke="rgb(34 197 94)" 
                strokeWidth={2}
                dot={{ fill: 'rgb(34 197 94)', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="failed" 
                stroke="rgb(239 68 68)" 
                strokeWidth={2}
                dot={{ fill: 'rgb(239 68 68)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Execution History */}
      <div className="card">
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">Recent Executions</h2>
            <button className="btn-secondary flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg">
              <tr>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Status</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Workflow</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Start Time</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Duration</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Nodes</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Cost</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Error</th>
              </tr>
            </thead>
            <tbody>
              {executions.map((execution) => (
                <tr key={execution.id} className="border-t border-gray-700 hover:bg-bg hover:bg-opacity-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(execution.status)}
                      {getStatusBadge(execution.status)}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-text-primary">{execution.workflowName}</p>
                      <p className="text-sm text-text-secondary">{execution.id}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-text-secondary">{execution.startTime}</td>
                  <td className="py-4 px-6 text-text-primary">{execution.duration}</td>
                  <td className="py-4 px-6 text-text-primary">{execution.nodes}</td>
                  <td className="py-4 px-6 text-text-primary">{execution.cost}</td>
                  <td className="py-4 px-6">
                    {execution.error ? (
                      <span className="text-red-400 text-sm">{execution.error}</span>
                    ) : (
                      <span className="text-text-secondary">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {executions.length === 0 && (
          <div className="p-12 text-center">
            <TrendingUp className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No executions yet</h3>
            <p className="text-text-secondary">Execute some workflows to see performance data here.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ExecutionMonitor