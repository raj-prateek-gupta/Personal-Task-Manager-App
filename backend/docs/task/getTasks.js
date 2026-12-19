/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Retrieve all tasks belonging to the authenticated user
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, completed]
 *         description: Filter tasks by completion status
 *         example: pending
 *
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [low, medium, high]
 *         description: Filter tasks by priority
 *         example: high
 *
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter tasks with due dates starting from this date
 *         example: "2026-12-01"
 *
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter tasks with due dates up to this date
 *         example: "2026-12-31"
 *
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [dueDate, priority]
 *           default: dueDate
 *         description: Field used to sort the tasks
 *
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: ASC
 *         description: Sorting direction
 *
 *     responses:
 *       200:
 *         description: Tasks retrieved successfully
 *       400:
 *         description: Invalid filtering or sorting parameters
 *       401:
 *         description: Unauthorized or invalid token
 */
