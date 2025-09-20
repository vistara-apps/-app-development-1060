import React, { useState, useCallback } from 'react'
import { 
  Save, 
  Play, 
  Settings, 
  Trash2,
  Plus,
  Brain,
  Globe,
  Code,
  Database,
  MessageSquare,
  Zap
} from 'lucide-react'
import NodePalette from './NodePalette'
import FlowCanvas from './FlowCanvas'

const FlowBuilder = ({ workflow, onSave }) => {
  const [nodes, setNodes] = useState([
    {
      id: '1',
      type: 'trigger',
      position: { x: 100, y: 100 },
      data: { 
        label: 'Webhook Trigger',
        description: 'Receives incoming HTTP requests',
        configured: true
      }
    },
    {
      id: '2', 
      type: 'ai',
      position: { x: 400, y: 100 },
      data: {
        label: 'OpenAI GPT-4',
        description: 'Generate AI responses',
        configured: false
      }
    }
  ])

  const [connections, setConnections] = useState([
    { id: 'e1-2', source: '1', target: '2' }
  ])

  const [selectedNode, setSelectedNode] = useState(null)
  const [isConfigPanelOpen, setIsConfigPanelOpen] = useState(false)

  const nodeTypes = [
    {
      id: 'trigger',
      name: 'Webhook Trigger',
      icon: Globe,
      category: 'Triggers',
      description: 'Start workflow on HTTP request'
    },
    {
      id: 'ai',
      name: 'OpenAI GPT',
      icon: Brain,
      category: 'AI Models',
      description: 'Generate text with AI'
    },
    {
      id: 'api',
      name: 'HTTP Request',
      icon: Code,
      category: 'Actions',
      description: 'Make API calls'
    },
    {
      id: 'database',
      name: 'Database Query',
      icon: Database,
      category: 'Data',
      description: 'Query databases'
    },
    {
      id: 'slack',
      name: 'Send Slack Message',
      icon: MessageSquare,
      category: 'Integrations',
      description: 'Post to Slack channels'
    },
    {
      id: 'condition',
      name: 'Condition',
      icon: Zap,
      category: 'Logic',
      description: 'Conditional branching'
    }
  ]

  const addNode = useCallback((nodeType) => {
    const newNode = {
      id: `node_${Date.now()}`,
      type: nodeType.id,
      position: { x: Math.random() * 300 + 200, y: Math.random() * 200 + 150 },
      data: {
        label: nodeType.name,
        description: nodeType.description,
        configured: false
      }
    }
    setNodes(prev => [...prev, newNode])
  }, [])

  const updateNode = useCallback((nodeId, updates) => {
    setNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ))
  }, [])

  const deleteNode = useCallback((nodeId) => {
    setNodes(prev => prev.filter(node => node.id !== nodeId))
    setConnections(prev => prev.filter(conn => 
      conn.source !== nodeId && conn.target !== nodeId
    ))
  }, [])

  const saveWorkflow = () => {
    const updatedWorkflow = {
      ...workflow,
      definition: {
        nodes,
        connections
      }
    }
    onSave(updatedWorkflow)
    alert('Workflow saved successfully!')
  }

  const testWorkflow = () => {
    alert('Testing workflow... Check execution monitor for results.')
  }

  return (
    <div className="h-[calc(100vh-73px)] flex">
      {/* Node Palette */}
      <NodePalette 
        nodeTypes={nodeTypes}
        onAddNode={addNode}
      />

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-surface border-b border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-text-primary">{workflow?.name || 'Untitled Workflow'}</h1>
              <p className="text-text-secondary text-sm">{nodes.length} nodes, {connections.length} connections</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <button 
                onClick={testWorkflow}
                className="btn-secondary flex items-center space-x-2"
              >
                <Play className="w-4 h-4" />
                <span>Test</span>
              </button>
              <button 
                onClick={saveWorkflow}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
              <button 
                onClick={() => setIsConfigPanelOpen(!isConfigPanelOpen)}
                className="btn-secondary"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 relative">
          <FlowCanvas
            nodes={nodes}
            connections={connections}
            onNodeSelect={setSelectedNode}
            onNodeUpdate={updateNode}
            onNodeDelete={deleteNode}
            onConnect={(connection) => setConnections(prev => [...prev, connection])}
          />
        </div>
      </div>

      {/* Configuration Panel */}
      {isConfigPanelOpen && (
        <div className="w-80 bg-surface border-l border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            {selectedNode ? 'Node Configuration' : 'Workflow Settings'}
          </h3>
          
          {selectedNode ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Node Name
                </label>
                <input 
                  type="text"
                  value={selectedNode.data.label}
                  onChange={(e) => updateNode(selectedNode.id, {
                    data: { ...selectedNode.data, label: e.target.value }
                  })}
                  className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Description
                </label>
                <textarea 
                  value={selectedNode.data.description}
                  onChange={(e) => updateNode(selectedNode.id, {
                    data: { ...selectedNode.data, description: e.target.value }
                  })}
                  className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary h-20"
                />
              </div>

              {selectedNode.type === 'ai' && (
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    AI Model
                  </label>
                  <select className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary">
                    <option>GPT-4</option>
                    <option>GPT-3.5 Turbo</option>
                    <option>Claude 3</option>
                  </select>
                </div>
              )}

              <button 
                onClick={() => deleteNode(selectedNode.id)}
                className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Node</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Workflow Name
                </label>
                <input 
                  type="text"
                  defaultValue={workflow?.name}
                  className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Description
                </label>
                <textarea 
                  defaultValue={workflow?.description}
                  className="w-full bg-bg border border-gray-600 rounded-md px-3 py-2 text-text-primary h-20"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default FlowBuilder