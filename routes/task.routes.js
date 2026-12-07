const express = require('express');
const router = express.Router();

const authMiddleWare = require('../middleware/auth.middleware');
const {createTask, getAllTasks, getTaskById, updatataskById, deleteTaskById} = require('../controllers/task.controller');

router.use(authMiddleWare);

router.post('/',createTask);
router.get('/',getAllTasks);
router.get('/:id', getTaskById);
router.put('/:id', updatataskById);
router.delete('/:id', deleteTaskById)

module.exports = router;