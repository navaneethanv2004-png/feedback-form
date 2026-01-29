const Feedback = require('../models/Feedback');

// Submit feedback
exports.submitFeedback = async (req, res) => {
    try {
        const { subject, category, rating, message } = req.body;

        const feedback = new Feedback({
            subject,
            category,
            rating,
            message,
            studentId: req.user.userId,
            studentName: req.user.name
        });

        await feedback.save();

        res.status(201).json({
            message: 'Feedback submitted successfully',
            feedback
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get student's feedback
exports.getStudentFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find({ studentId: req.user.userId }).sort({ createdAt: -1 });
        res.json({ feedback });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all feedback (Staff and Admin)
exports.getAllFeedback = async (req, res) => {
    try {
        if (!['staff', 'admin'].includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const feedback = await Feedback.find().sort({ createdAt: -1 });
        res.json({ feedback });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update feedback status (Staff and Admin)
exports.updateFeedbackStatus = async (req, res) => {
    try {
        if (!['staff', 'admin'].includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const feedback = await Feedback.findById(req.params.id);
        if (!feedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }

        feedback.status = req.body.status;
        if (req.body.adminNotes) {
            feedback.adminNotes = req.body.adminNotes;
        }
        feedback.updatedAt = Date.now();

        await feedback.save();

        res.json({ message: 'Feedback updated', feedback });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get feedback statistics (Staff and Admin)
exports.getFeedbackStats = async (req, res) => {
    try {
        if (!['staff', 'admin'].includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const totalFeedback = await Feedback.countDocuments();
        const avgRating = await Feedback.aggregate([
            { $group: { _id: null, avgRating: { $avg: '$rating' } } }
        ]);

        const categoryStats = await Feedback.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        const statusStats = await Feedback.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        res.json({
            totalFeedback,
            averageRating: avgRating[0]?.avgRating || 0,
            categoryStats,
            statusStats
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete feedback (Admin only)
exports.deleteFeedback = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const feedback = await Feedback.findByIdAndDelete(req.params.id);
        if (!feedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }

        res.json({ message: 'Feedback deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
