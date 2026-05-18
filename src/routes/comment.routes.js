const router = require('express').Router();
const controller = require('../controllers/comment.controller');
const auth = require('../middleware/auth');

router.post('/', auth, controller.createComment);
router.get('/', controller.getComments);

module.exports = router;