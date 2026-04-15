const router = require('express').Router();
const c = require('../controllers/taskController');
const auth = require('../middleware/auth');

router.use(auth);
router.post('/', c.createTask);
router.get('/', c.getTasks);
router.put('/:id', c.updateTask);
router.delete('/:id', c.deleteTask);

module.exports = router;