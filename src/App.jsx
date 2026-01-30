import { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab !== 'dashboard' && (
        <div className="flex flex-col items-center justify-center h-[60vh] text-[var(--text-secondary)]">
          <div className="text-2xl font-mono mb-4">Under Construction</div>
          <p>The {activeTab} module is coming soon.</p>
        </div>
      )}
    </Layout>
  )
}

export default App
