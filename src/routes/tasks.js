const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createTask,
  listTasks,
  updateTask,
  deleteTask,
  markCompleted,
  markPending
} = require('../controllers/taskController');

// all routes protected by JWT middleware
router.use(auth);

router.post('/', createTask);
router.get('/', listTasks);
router.put('/:taskId', updateTask);
router.delete('/:taskId', deleteTask);
router.post('/:taskId/markCompleted', markCompleted);
router.post('/:taskId/markPending', markPending);

module.exports = router;
