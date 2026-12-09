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
