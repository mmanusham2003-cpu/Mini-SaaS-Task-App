const express = require('express');
const router = express.Router();
const { createTask, getMyTasks, updateTask, deleteTask } = require('../controllers/taskController');
const verifyToken = require('../middlewares/verifyToken');

// All task routes are protected
router.use(verifyToken);

router.post('/', createTask);
router.get('/', getMyTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
