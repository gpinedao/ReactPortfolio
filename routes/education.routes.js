const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const {
  createEducation,
  getEducations,
  getEducationById,
  updateEducation,
  deleteEducation
} = require('../controllers/education.controller');

// Debug check
console.log('createEducation type:', typeof createEducation);

router.post('/', authMiddleware, createEducation);
router.get('/', authMiddleware, getEducations);
router.get('/:id', authMiddleware, getEducationById);
router.put('/:id', authMiddleware, updateEducation);
router.delete('/:id', authMiddleware, deleteEducation);

module.exports = router;
