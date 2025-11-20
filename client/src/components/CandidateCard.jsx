import React from 'react'
import StatusDropdown from './StatusDropdown'
import { deleteCandidate } from '../api/api'

const CandidateCard = ({ candidate, onUpdate }) => {
  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${candidate.name}?`)) {
      try {
        await deleteCandidate(candidate._id)
        onUpdate()
      } catch (error) {
        console.error('Error deleting candidate:', error)
        alert('Failed to delete candidate')
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="candidate-card">
      <div className="card-header">
        <h3 className="candidate-name">{candidate.name}</h3>
        <StatusDropdown 
          candidate={candidate} 
          onStatusChange={onUpdate}
        />
      </div>
      
      <div className="card-content">
        <div className="candidate-info">
          <div className="info-item">
            <span className="label">Email:</span>
            <span className="value">{candidate.email}</span>
          </div>
          <div className="info-item">
            <span className="label">Phone:</span>
            <span className="value">{candidate.phone}</span>
          </div>
          <div className="info-item">
            <span className="label">Job Title:</span>
            <span className="value">{candidate.jobTitle}</span>
          </div>
          <div className="info-item">
            <span className="label">Added:</span>
            <span className="value">{formatDate(candidate.createdAt)}</span>
          </div>
        </div>

        {candidate.resumeUrl && (
          <div className="resume-section">
            <a 
              href={`http://localhost:5000${candidate.resumeUrl}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="resume-link"
            >
              📄 View Resume
            </a>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button 
          className="delete-btn"
          onClick={handleDelete}
          title="Delete candidate"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default CandidateCard