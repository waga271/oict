const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Course = require('../models/Course');
const { protect } = require('../middleware/auth');

// @route   POST /api/comments
// @desc    Add a comment/review
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { courseId, text, rating } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    const existingComment = await Comment.findOne({ user: req.user._id, course: courseId });
    if (existingComment) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this course' });
    }

    const comment = await Comment.create({
      user: req.user._id,
      course: courseId,
      text,
      rating
    });

    // Update course average rating
    const allComments = await Comment.find({ course: courseId });
    const avgRating = allComments.reduce((acc, c) => acc + c.rating, 0) / allComments.length;
    course.rating = Math.round(avgRating * 10) / 10;
    course.totalRatings = allComments.length;
    await course.save();

    const populatedComment = await Comment.findById(comment._id).populate('user', 'name avatar');
    res.status(201).json({ success: true, comment: populatedComment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/comments/course/:courseId
// @desc    Get comments for a course
// @access  Public
router.get('/course/:courseId', async (req, res) => {
  try {
    const comments = await Comment.find({ course: req.params.courseId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });
    res.json({ success: true, comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/comments/:id
// @desc    Delete a comment
// @access  Private (Owner)
router.delete('/:id', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' });
    }
    if (comment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const courseId = comment.course;
    await Comment.findByIdAndDelete(req.params.id);

    // Recalculate rating
    const allComments = await Comment.find({ course: courseId });
    const course = await Course.findById(courseId);
    if (allComments.length > 0) {
      const avgRating = allComments.reduce((acc, c) => acc + c.rating, 0) / allComments.length;
      course.rating = Math.round(avgRating * 10) / 10;
      course.totalRatings = allComments.length;
    } else {
      course.rating = 0;
      course.totalRatings = 0;
    }
    await course.save();

    res.json({ success: true, message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
