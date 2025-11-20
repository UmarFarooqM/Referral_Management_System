const Candidate = require('../models/Candidate');
const fs = require('fs');
const path = require('path');

// Create new candidate
exports.createCandidate = async (req, res) => {
  try {
    const { name, email, phone, jobTitle } = req.body;

    // Check if candidate with email already exists
    const existingCandidate = await Candidate.findOne({ email });
    if (existingCandidate) {
      return res.status(400).json({
        success: false,
        error: 'Candidate with this email already exists'
      });
    }

    // Build candidate data
    const candidateData = {
      name,
      email,
      phone,
      jobTitle
    };

    // Add resume URL if file was uploaded
    if (req.file) {
      candidateData.resumeUrl = `/uploads/resumes/${req.file.filename}`;
    }

    const candidate = await Candidate.create(candidateData);

    res.status(201).json({
      success: true,
      data: candidate
    });
  } catch (error) {
    console.error('Create candidate error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create candidate'
    });
  }
};

// Get all candidates with optional search/filter
exports.getCandidates = async (req, res) => {
  try {
    const { search, status } = req.query;
    let query = {};

    // Search functionality
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { jobTitle: { $regex: search, $options: 'i' } },
        { status: { $regex: search, $options: 'i' } }
      ];
    }

    // Status filter
    if (status && ['Pending', 'Reviewed', 'Hired'].includes(status)) {
      query.status = status;
    }

    const candidates = await Candidate.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: candidates,
      count: candidates.length
    });
  } catch (error) {
    console.error('Get candidates error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch candidates'
    });
  }
};

// Update candidate status
exports.updateCandidateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Pending', 'Reviewed', 'Hired'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Status must be one of: Pending, Reviewed, Hired'
      });
    }

    const candidate = await Candidate.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!candidate) {
      return res.status(404).json({
        success: false,
        error: 'Candidate not found'
      });
    }

    res.json({
      success: true,
      data: candidate
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update candidate status'
    });
  }
};

// Delete candidate
exports.deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;

    const candidate = await Candidate.findById(id);
    if (!candidate) {
      return res.status(404).json({
        success: false,
        error: 'Candidate not found'
      });
    }

    // Delete resume file if exists
    if (candidate.resumeUrl) {
      const filePath = path.join(__dirname, '..', candidate.resumeUrl);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Candidate.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Candidate deleted successfully'
    });
  } catch (error) {
    console.error('Delete candidate error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete candidate'
    });
  }
};