import React, { useState, useEffect } from 'react'

const SearchBar = ({ 
  searchTerm, 
  onSearchChange, 
  statusFilter, 
  onStatusFilterChange 
}) => {
  const [inputValue, setInputValue] = useState(searchTerm)

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(inputValue)
    }, 300)

    return () => clearTimeout(timer)
  }, [inputValue, onSearchChange])

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  const handleStatusChange = (e) => {
    onStatusFilterChange(e.target.value)
  }

  const clearFilters = () => {
    setInputValue('')
    onStatusFilterChange('')
  }

  return (
    <div className="search-bar">
      <div className="search-input-group">
        <input
          type="text"
          placeholder="Search by name, job title, or status..."
          value={inputValue}
          onChange={handleInputChange}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <select 
          value={statusFilter} 
          onChange={handleStatusChange}
          className="status-filter"
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Reviewed">Reviewed</option>
          <option value="Hired">Hired</option>
        </select>
      </div>

      {(inputValue || statusFilter) && (
        <button 
          onClick={clearFilters}
          className="clear-filters-btn"
        >
          Clear Filters
        </button>
      )}
    </div>
  )
}

export default SearchBar