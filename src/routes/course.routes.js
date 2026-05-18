const router = require('express').Router();
const controller = require('../controllers/course.controller');
const auth = require('../middleware/auth');

router.post('/', auth, controller.createCourse);
router.get('/', controller.getCourses);
router.get('/:id', controller.getCourseById);
router.put('/:id', auth, controller.updateCourse);
router.delete('/:id', auth, controller.deleteCourse);

module.exports = router;