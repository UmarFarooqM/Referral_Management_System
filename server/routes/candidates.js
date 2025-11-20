const express = require('express');
const router = express.Router();
const {
  createCandidate,
  getCandidates,
  updateCandidateStatus,
  deleteCandidate
} = require('../controllers/candidateController');
const upload = require('../middleware/uploadResume');
const validateRequest = require('../middleware/validateRequest');

router.post('/', upload.single('resume'), validateRequest, createCandidate);
router.get('/', getCandidates);
router.put('/:id/status', updateCandidateStatus);
router.delete('/:id', deleteCandidate);

module.exports = router;