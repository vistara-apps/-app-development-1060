import React, { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'

const NodePalette = ({ nodeTypes, onAddNode }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedCategories, setExpandedCategories] = useState(['Triggers', 'AI Models'])

  const categories = [...new Set(nodeTypes.map(node => node.category))]
  
  const filteredNodes = nodeTypes.filter(node =>
    node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    node.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleCategory = (category) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  return (
    <div className="w-80 bg-surface border-r border-gray-700 flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-text-primary mb-3">Node Palette</h2>
        
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-bg border border-gray-600 rounded-md pl-10 pr-4 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {categories.map(category => {
          const categoryNodes = filteredNodes.filter(node => node.category === category)
          if (categoryNodes.length === 0) return null

          return (
            <div key={category} className="mb-4">
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between py-2 text-left"
              >
                <span className="font-medium text-text-primary">{category}</span>
                <ChevronDown 
                  className={`w-4 h-4 text-text-secondary transition-transform ${
                    expandedCategories.includes(category) ? 'rotate-180' : ''
                  }`} 
                />
              </button>

              {expandedCategories.includes(category) && (
                <div className="space-y-2 mt-2">
                  {categoryNodes.map(node => {
                    const Icon = node.icon
                    return (
                      <div
                        key={node.id}
                        draggable
                        onClick={() => onAddNode(node)}
                        className="p-3 bg-bg rounded-md border border-gray-600 cursor-pointer hover:border-accent transition-colors group"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-accent bg-opacity-20 rounded-md group-hover:bg-opacity-30 transition-colors">
                            <Icon className="w-4 h-4 text-accent" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-text-primary text-sm">{node.name}</h4>
                            <p className="text-text-secondary text-xs mt-1">{node.description}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default NodePalette