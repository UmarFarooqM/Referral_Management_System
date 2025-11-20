import React, { useState } from 'react'
import { createCandidate } from '../api/api'

const CandidateForm = ({ onCandidateAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    jobTitle: ''
  })
  const [resume, setResume] = useState(null)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name cannot exceed 100 characters'
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Phone validation
    const phoneRegex = /^\d{10}$/
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required'
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Phone must be exactly 10 digits'
    }

    // Job title validation
    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = 'Job title is required'
    } else if (formData.jobTitle.length > 100) {
      newErrors.jobTitle = 'Job title cannot exceed 100 characters'
    }

    // Resume validation (optional but if provided, must be PDF)
    if (resume && resume.type !== 'application/pdf') {
      newErrors.resume = 'Only PDF files are allowed'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    setResume(file)
    if (errors.resume) {
      setErrors(prev => ({
        ...prev,
        resume: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      const submitData = new FormData()
      submitData.append('name', formData.name)
      submitData.append('email', formData.email)
      submitData.append('phone', formData.phone)
      submitData.append('jobTitle', formData.jobTitle)
      if (resume) {
        submitData.append('resume', resume)
      }

      const response = await createCandidate(submitData)
      
      if (response.success) {
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          jobTitle: ''
        })
        setResume(null)
        document.getElementById('resume').value = ''
        setErrors({})
        onCandidateAdded()
        alert('Candidate added successfully!')
      }
    } catch (error) {
      console.error('Error creating candidate:', error)
      alert(error.response?.data?.error || 'Failed to create candidate')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="candidate-form">
      <h2>Add New Candidate</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter candidate's full name"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={errors.email ? 'error' : ''}
            placeholder="Enter email address"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className={errors.phone ? 'error' : ''}
            placeholder="Enter 10-digit phone number"
            pattern="[0-9]{10}"
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="jobTitle">Job Title *</label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleInputChange}
            className={errors.jobTitle ? 'error' : ''}
            placeholder="Enter job title"
          />
          {errors.jobTitle && <span className="error-text">{errors.jobTitle}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="resume">Resume (PDF, optional)</label>
          <input
            type="file"
            id="resume"
            name="resume"
            onChange={handleFileChange}
            className={errors.resume ? 'error' : ''}
            accept=".pdf,application/pdf"
          />
          {errors.resume && <span className="error-text">{errors.resume}</span>}
          <div className="file-hint">Maximum file size: 5MB</div>
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Adding Candidate...' : 'Add Candidate'}
        </button>
      </form>
    </div>
  )
}

export default CandidateForm