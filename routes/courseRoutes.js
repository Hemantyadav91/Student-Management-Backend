const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Get courses - accessible to both admin and student
router.get('/', authMiddleware, roleMiddleware(['admin', 'student']), courseController.getAllCourses);

// Create course - admin only
router.post('/', authMiddleware, roleMiddleware(['admin']), courseController.createCourse);

module.exports = router;