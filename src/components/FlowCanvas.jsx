import React, { useState, useRef, useCallback } from 'react'
import { 
  Brain,
  Globe, 
  Code,
  Database,
  MessageSquare,
  Zap,
  Settings,
  X
} from 'lucide-react'

const FlowCanvas = ({ 
  nodes, 
  connections, 
  onNodeSelect, 
  onNodeUpdate, 
  onNodeDelete, 
  onConnect 
}) => {
  const [selectedNode, setSelectedNode] = useState(null)
  const [draggedNode, setDraggedNode] = useState(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [connecting, setConnecting] = useState(null)
  const canvasRef = useRef(null)

  const getNodeIcon = (type) => {
    const icons = {
      trigger: Globe,
      ai: Brain,
      api: Code,
      database: Database,
      slack: MessageSquare,
      condition: Zap
    }
    return icons[type] || Code
  }

  const handleNodeMouseDown = useCallback((e, node) => {
    e.preventDefault()
    const rect = canvasRef.current.getBoundingClientRect()
    const offsetX = e.clientX - rect.left - node.position.x
    const offsetY = e.clientY - rect.top - node.position.y
    
    setDraggedNode(node)
    setDragOffset({ x: offsetX, y: offsetY })
    setSelectedNode(node)
    onNodeSelect(node)
  }, [onNodeSelect])

  const handleMouseMove = useCallback((e) => {
    if (draggedNode && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect()
      const newPosition = {
        x: e.clientX - rect.left - dragOffset.x,
        y: e.clientY - rect.top - dragOffset.y
      }
      
      onNodeUpdate(draggedNode.id, { position: newPosition })
    }
  }, [draggedNode, dragOffset, onNodeUpdate])

  const handleMouseUp = useCallback(() => {
    setDraggedNode(null)
    setDragOffset({ x: 0, y: 0 })
  }, [])

  const handleConnectionStart = (nodeId) => {
    setConnecting(nodeId)
  }

  const handleConnectionEnd = (targetNodeId) => {
    if (connecting && connecting !== targetNodeId) {
      const newConnection = {
        id: `${connecting}-${targetNodeId}`,
        source: connecting,
        target: targetNodeId
      }
      onConnect(newConnection)
    }
    setConnecting(null)
  }

  // Get connection path
  const getConnectionPath = (sourceNode, targetNode) => {
    const sourceX = sourceNode.position.x + 150 // node width
    const sourceY = sourceNode.position.y + 40  // node height / 2
    const targetX = targetNode.position.x
    const targetY = targetNode.position.y + 40

    const midX = (sourceX + targetX) / 2
    
    return `M ${sourceX} ${sourceY} C ${midX} ${sourceY}, ${midX} ${targetY}, ${targetX} ${targetY}`
  }

  return (
    <div
      ref={canvasRef}
      className="w-full h-full bg-bg relative overflow-hidden cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Grid Background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <pattern
            id="grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgb(55 65 81)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {connections.map(connection => {
          const sourceNode = nodes.find(n => n.id === connection.source)
          const targetNode = nodes.find(n => n.id === connection.target)
          
          if (!sourceNode || !targetNode) return null
          
          return (
            <path
              key={connection.id}
              d={getConnectionPath(sourceNode, targetNode)}
              stroke="rgb(34 197 94)"
              strokeWidth="2"
              fill="none"
              className="drop-shadow-sm"
            />
          )
        })}
      </svg>

      {/* Nodes */}
      {nodes.map(node => {
        const Icon = getNodeIcon(node.type)
        const isSelected = selectedNode?.id === node.id
        
        return (
          <div
            key={node.id}
            className={`absolute flow-node ${isSelected ? 'selected' : ''}`}
            style={{
              left: node.position.x,
              top: node.position.y,
              width: '150px'
            }}
            onMouseDown={(e) => handleNodeMouseDown(e, node)}
            onClick={() => handleConnectionEnd(node.id)}
          >
            {/* Connection Points */}
            <div
              className="absolute left-[-8px] top-1/2 transform -translate-y-1/2 w-4 h-4 bg-accent rounded-full border-2 border-surface cursor-pointer hover:scale-110 transition-transform"
              title="Input"
            />
            <div
              className="absolute right-[-8px] top-1/2 transform -translate-y-1/2 w-4 h-4 bg-accent rounded-full border-2 border-surface cursor-pointer hover:scale-110 transition-transform"
              onClick={(e) => {
                e.stopPropagation()
                handleConnectionStart(node.id)
              }}
              title="Output"
            />

            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-accent bg-opacity-20 rounded-md">
                <Icon className="w-4 h-4 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-text-primary text-sm truncate">
                  {node.data.label}
                </h4>
              </div>
              {!node.data.configured && (
                <div className="w-2 h-2 bg-yellow-500 rounded-full" title="Not configured" />
              )}
            </div>
            
            <p className="text-text-secondary text-xs leading-relaxed">
              {node.data.description}
            </p>

            {isSelected && (
              <div className="absolute top-2 right-2 flex space-x-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    // Open configuration
                  }}
                  className="p-1 bg-surface rounded hover:bg-gray-600 transition-colors"
                >
                  <Settings className="w-3 h-3 text-text-secondary" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onNodeDelete(node.id)
                  }}
                  className="p-1 bg-red-600 rounded hover:bg-red-700 transition-colors"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            )}
          </div>
        )
      })}

      {/* Instruction Text */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">Start Building Your Workflow</h3>
            <p className="text-text-secondary">Drag nodes from the palette to create your automation flow</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default FlowCanvas