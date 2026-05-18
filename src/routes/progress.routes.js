const router = require('express').Router();
const controller = require('../controllers/progress.controller');
const auth = require('../middleware/auth');

router.post('/', auth, controller.saveProgress);
router.get('/', auth, controller.getProgress);

module.exports = router;