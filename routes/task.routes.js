const express = require('express');
const router = express.Router();

const authMiddleWare = require('../middleware/auth.middleware');
const {createTask, getAllTasks, getTaskById, updatetaskById, deleteTaskById} = require('../controllers/task.controller');
const validate = require('../middleware/validator.middleware');
const {createTaskSchema, updatetaskSchema} = require('../validators/task.validator')

router.use(authMiddleWare);

/**
 * @openapi
 * /tasks:
 *   post:
 *     summary: Create a new task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - priority
 *               - dueDate
 *             properties:
 *               title:
 *                 type: string
 *                 example: Learn Sequelize
 *               description:
 *                 type: string
 *                 example: Understand Sequelize associations
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *                 example: high
 *               dueDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-12-15"
 *               status:
 *                 type: string
 *                 enum: [pending, completed]
 *                 example: pending
 *     responses:
 *       201:
 *         description: Task created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized or invalid token
 */
router.post('/', validate(createTaskSchema), createTask);

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Retrieve all tasks belonging to the authenticated user
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Tasks retrieved successfully
 *       401:
 *         description: Unauthorized or invalid token
 */
router.get('/',getAllTasks);

/**
 * @openapi
 * /tasks/{id}:
 *   get:
 *     summary: Retrieve a specific task by ID
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique ID of the task
 *         example: 1
 *     responses:
 *       200:
 *         description: Task retrieved successfully
 *       401:
 *         description: Unauthorized or invalid token
 *       404:
 *         description: Task not found
 */
router.get('/:id', getTaskById);

/**
 * @openapi
 * /tasks/{id}:
 *   put:
 *     summary: Update an existing task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique ID of the task
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             properties:
 *               title:
 *                 type: string
 *                 example: Complete Sequelize
 *               description:
 *                 type: string
 *                 example: Finish Sequelize associations
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *                 example: medium
 *               dueDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-12-20"
 *               status:
 *                 type: string
 *                 enum: [pending, completed]
 *                 example: completed
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized or invalid token
 *       404:
 *         description: Task not found
 */
router.put('/:id', validate(updatetaskSchema), updatetaskById);

/**
 * @openapi
 * /tasks/{id}:
 *   delete:
 *     summary: Delete a task by ID
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique ID of the task
 *         example: 1
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *       401:
 *         description: Unauthorized or invalid token
 *       404:
 *         description: Task not found
 */
router.delete('/:id', deleteTaskById)

module.exports = router;