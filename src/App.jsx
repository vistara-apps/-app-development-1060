import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import FlowBuilder from './components/FlowBuilder'
import ExecutionMonitor from './components/ExecutionMonitor'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [workflows, setWorkflows] = useState([
    {
      id: '1',
      name: 'Customer Support Bot',
      description: 'Automated customer inquiry handling with AI responses',
      status: 'active',
      executions: 1247,
      lastRun: '2 hours ago',
      created: '2024-01-15'
    },
    {
      id: '2', 
      name: 'Content Generator',
      description: 'Generate blog posts and social media content using AI',
      status: 'draft',
      executions: 0,
      lastRun: 'Never',
      created: '2024-01-20'
    }
  ])

  const [selectedWorkflow, setSelectedWorkflow] = useState(null)

  const createNewWorkflow = () => {
    const newWorkflow = {
      id: Date.now().toString(),
      name: 'New Workflow',
      description: 'A new automation workflow',
      status: 'draft',
      executions: 0,
      lastRun: 'Never',
      created: new Date().toISOString().split('T')[0]
    }
    setWorkflows([...workflows, newWorkflow])
    setSelectedWorkflow(newWorkflow)
    setCurrentView('builder')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            workflows={workflows}
            onCreateWorkflow={createNewWorkflow}
            onEditWorkflow={(workflow) => {
              setSelectedWorkflow(workflow)
              setCurrentView('builder')
            }}
          />
        )
      case 'builder':
        return (
          <FlowBuilder 
            workflow={selectedWorkflow}
            onSave={(updatedWorkflow) => {
              setWorkflows(workflows.map(w => 
                w.id === updatedWorkflow.id ? updatedWorkflow : w
              ))
            }}
          />
        )
      case 'executions':
        return <ExecutionMonitor workflows={workflows} />
      default:
        return <Dashboard workflows={workflows} onCreateWorkflow={createNewWorkflow} />
    }
  }

  return (
    <AppShell 
      currentView={currentView}
      onNavigate={setCurrentView}
    >
      {renderCurrentView()}
    </AppShell>
  )
}

export default App