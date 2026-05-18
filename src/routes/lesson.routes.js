const router = require('express').Router();
const controller = require('../controllers/lesson.controller');
const auth = require('../middleware/auth');

router.post('/', auth, controller.createLesson);
router.get('/', controller.getLessons);

module.exports = router;