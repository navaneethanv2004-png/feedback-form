const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const auth = require('../middleware/auth');

// Student routes
router.post('/submit', auth, feedbackController.submitFeedback);
router.get('/my-feedback', auth, feedbackController.getStudentFeedback);

// Staff and Admin routes
router.get('/all', auth, feedbackController.getAllFeedback);
router.put('/:id/status', auth, feedbackController.updateFeedbackStatus);
router.get('/stats', auth, feedbackController.getFeedbackStats);

// Admin only
router.delete('/:id', auth, feedbackController.deleteFeedback);

module.exports = router;
