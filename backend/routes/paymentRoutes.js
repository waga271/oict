const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/payments
// @desc    Process payment (simulated) and enroll
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { courseId, method } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    });
    if (existingEnrollment) {
      return res.status(400).json({ success: false, message: 'Already enrolled in this course' });
    }

    // Create payment record (simulated)
    const payment = await Payment.create({
      student: req.user._id,
      course: courseId,
      amount: course.price,
      method: method || 'credit_card',
      status: 'completed'
    });

    // Auto-enroll after payment
    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: courseId
    });

    course.enrollmentCount += 1;
    await course.save();

    res.status(201).json({ success: true, payment, enrollment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/payments/my
// @desc    Get student's payment history
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    const payments = await Payment.find({ student: req.user._id })
      .populate('course', 'title thumbnail')
      .sort({ paidAt: -1 });
    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/payments
// @desc    Get all payments (admin)
// @access  Private (Admin)
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('student', 'name email')
      .populate('course', 'title')
      .sort({ paidAt: -1 });

    const totalRevenue = payments
      .filter(p => p.status === 'completed')
      .reduce((acc, p) => acc + p.amount, 0);

    res.json({ success: true, payments, totalRevenue });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
