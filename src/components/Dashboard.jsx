import React from 'react'
import { 
  Plus, 
  Play, 
  Pause, 
  Edit3, 
  MoreHorizontal,
  TrendingUp,
  Clock,
  Users,
  Zap
} from 'lucide-react'

const Dashboard = ({ workflows, onCreateWorkflow, onEditWorkflow }) => {
  const stats = [
    {
      label: 'Total Workflows',
      value: workflows.length,
      icon: Zap,
      change: '+12%',
      changeType: 'positive'
    },
    {
      label: 'Active Executions', 
      value: '23',
      icon: Play,
      change: '+8%',
      changeType: 'positive'
    },
    {
      label: 'Success Rate',
      value: '98.5%',
      icon: TrendingUp,
      change: '+2.1%',
      changeType: 'positive'
    },
    {
      label: 'Avg. Runtime',
      value: '2.3s',
      icon: Clock,
      change: '-0.2s',
      changeType: 'positive'
    }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
            <p className="text-text-secondary mt-1">Manage your AI-powered workflows</p>
          </div>
          <button 
            onClick={onCreateWorkflow}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Workflow</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-text-primary mt-2">{stat.value}</p>
                  <p className={`text-xs mt-1 ${stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'}`}>
                    {stat.change} from last week
                  </p>
                </div>
                <div className="p-3 bg-accent bg-opacity-20 rounded-lg">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Workflows Table */}
      <div className="card">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-text-primary">Your Workflows</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg">
              <tr>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Name</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Status</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Executions</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Last Run</th>
                <th className="text-left py-3 px-6 text-text-secondary font-medium">Created</th>
                <th className="text-right py-3 px-6 text-text-secondary font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {workflows.map((workflow) => (
                <tr key={workflow.id} className="border-t border-gray-700 hover:bg-bg hover:bg-opacity-50">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-text-primary">{workflow.name}</p>
                      <p className="text-sm text-text-secondary">{workflow.description}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      workflow.status === 'active' 
                        ? 'bg-green-100 text-green-800 bg-opacity-20' 
                        : 'bg-yellow-100 text-yellow-800 bg-opacity-20'
                    }`}>
                      {workflow.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-text-primary">{workflow.executions.toLocaleString()}</td>
                  <td className="py-4 px-6 text-text-secondary">{workflow.lastRun}</td>
                  <td className="py-4 px-6 text-text-secondary">{workflow.created}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => onEditWorkflow(workflow)}
                        className="p-2 text-text-secondary hover:text-text-primary hover:bg-bg rounded-md"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-bg rounded-md">
                        {workflow.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-bg rounded-md">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {workflows.length === 0 && (
          <div className="p-12 text-center">
            <Workflow className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No workflows yet</h3>
            <p className="text-text-secondary mb-4">Create your first AI-powered workflow to get started.</p>
            <button onClick={onCreateWorkflow} className="btn-primary">
              Create Workflow
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard