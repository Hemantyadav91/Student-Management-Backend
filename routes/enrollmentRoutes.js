const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// All routes require authentication and student role
router.use(authMiddleware);
router.use(roleMiddleware(['student']));

router.post('/enroll/:courseId', enrollmentController.enrollInCourse);
router.get('/my-courses', enrollmentController.getMyCourses);

module.exports = router;