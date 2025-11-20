import React, { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import CandidateForm from './components/CandidateForm'
import { getCandidates } from './api/api'

function App() {
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('dashboard')

  const fetchCandidates = async () => {
    try {
      setLoading(true)
      const response = await getCandidates()
      if (response.success) {
        setCandidates(response.data)
      }
    } catch (err) {
      setError('Failed to fetch candidates')
      console.error('Error fetching candidates:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCandidates()
  }, [])

  const handleCandidateAdded = () => {
    fetchCandidates()
    setActiveTab('dashboard')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Candidate Referral System</h1>
        <nav className="nav-tabs">
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={activeTab === 'add' ? 'active' : ''}
            onClick={() => setActiveTab('add')}
          >
            Add Candidate
          </button>
        </nav>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner">
            {error}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <Dashboard 
            candidates={candidates} 
            loading={loading}
            onCandidateUpdate={fetchCandidates}
          />
        )}

        {activeTab === 'add' && (
          <CandidateForm onCandidateAdded={handleCandidateAdded} />
        )}
      </main>
    </div>
  )
}

export default App