import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Errors from './pages/Errors'
import Workflows from './pages/Workflows'
import Analytics from './pages/Analytics'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'errors':
        return <Errors />
      case 'workflows':
        return <Workflows />
      case 'analytics':
        return <Analytics />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderPage()}
    </AppShell>
  )
}

export default App