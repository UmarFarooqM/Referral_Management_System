import React, { useState } from 'react'
import { updateCandidateStatus } from '../api/api'

const StatusDropdown = ({ candidate, onStatusChange }) => {
  const [loading, setLoading] = useState(false)

  const handleStatusChange = async (newStatus) => {
    if (newStatus === candidate.status) return

    setLoading(true)
    try {
      await updateCandidateStatus(candidate._id, newStatus)
      onStatusChange()
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update status')
    } finally {
      setLoading(false)
    }
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending': return 'status-pending'
      case 'Reviewed': return 'status-reviewed'
      case 'Hired': return 'status-hired'
      default: return 'status-pending'
    }
  }

  return (
    <div className="status-dropdown">
      {loading ? (
        <span className="status-loading">Updating...</span>
      ) : (
        <select
          value={candidate.status}
          onChange={(e) => handleStatusChange(e.target.value)}
          className={`status-select ${getStatusClass(candidate.status)}`}
        >
          <option value="Pending">Pending</option>
          <option value="Reviewed">Reviewed</option>
          <option value="Hired">Hired</option>
        </select>
      )}
    </div>
  )
}

export default StatusDropdown