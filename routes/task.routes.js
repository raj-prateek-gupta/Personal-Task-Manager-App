const express = require('express');
const router = express.Router();

const authMiddleWare = require('../middleware/auth.middleware');
const {
    createTask,
    getAllTasks,
    getTaskById,
    updatetaskById,
    deleteTaskById,
} = require('../controllers/task.controller');
const validate = require('../middleware/validator.middleware');
const { createTaskSchema, updatetaskSchema } = require('../validators/task.validator');

router.use(authMiddleWare);

router.post('/', validate(createTaskSchema), createTask);
router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.put('/:id', validate(updatetaskSchema), updatetaskById);
router.delete('/:id', deleteTaskById);
module.exports = router;
