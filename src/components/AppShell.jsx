import React from 'react'
import { 
  LayoutDashboard, 
  Workflow, 
  Activity, 
  Settings, 
  User,
  Bell,
  Search
} from 'lucide-react'

const AppShell = ({ children, currentView, onNavigate }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'builder', label: 'Flow Builder', icon: Workflow },
    { id: 'executions', label: 'Executions', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <Workflow className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-text-primary">FlowForge AI</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Search workflows..."
                className="bg-bg border border-gray-600 rounded-md pl-10 pr-4 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
              />
            </div>
            <button className="p-2 text-text-secondary hover:text-text-primary">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-text-secondary hover:text-text-primary">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-surface border-r border-gray-700 min-h-[calc(100vh-73px)]">
          <nav className="p-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => onNavigate(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                        currentView === item.id 
                          ? 'bg-accent text-white' 
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-bg">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell