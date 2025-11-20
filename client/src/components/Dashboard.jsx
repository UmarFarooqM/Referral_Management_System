import React, { useState, useMemo } from 'react'
import CandidateCard from './CandidateCard'
import SearchBar from './SearchBar'

const Dashboard = ({ candidates, loading, onCandidateUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filteredCandidates = useMemo(() => {
    return candidates.filter(candidate => {
      const matchesSearch = 
        candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.status.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatus = statusFilter ? candidate.status === statusFilter : true
      
      return matchesSearch && matchesStatus
    })
  }, [candidates, searchTerm, statusFilter])

  const statusCounts = useMemo(() => {
    const counts = { Pending: 0, Reviewed: 0, Hired: 0 }
    candidates.forEach(candidate => {
      counts[candidate.status]++
    })
    return counts
  }, [candidates])

  if (loading) {
    return <div className="loading">Loading candidates...</div>
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Candidate Dashboard</h2>
        <div className="metrics">
          <div className="metric-card">
            <span className="metric-value">{candidates.length}</span>
            <span className="metric-label">Total</span>
          </div>
          <div className="metric-card pending">
            <span className="metric-value">{statusCounts.Pending}</span>
            <span className="metric-label">Pending</span>
          </div>
          <div className="metric-card reviewed">
            <span className="metric-value">{statusCounts.Reviewed}</span>
            <span className="metric-label">Reviewed</span>
          </div>
          <div className="metric-card hired">
            <span className="metric-value">{statusCounts.Hired}</span>
            <span className="metric-label">Hired</span>
          </div>
        </div>
      </div>

      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <div className="candidates-grid">
        {filteredCandidates.length === 0 ? (
          <div className="empty-state">
            {candidates.length === 0 ? 'No candidates found. Add your first candidate!' : 'No candidates match your filters.'}
          </div>
        ) : (
          filteredCandidates.map(candidate => (
            <CandidateCard 
              key={candidate._id}
              candidate={candidate}
              onUpdate={onCandidateUpdate}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Dashboard