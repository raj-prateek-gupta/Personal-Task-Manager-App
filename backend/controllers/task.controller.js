const { Task } = require('../models');
const { Op } = require('sequelize');

const createTask = async (req, res, next) => {
    try {
        const { title, description, priority, dueDate, status } = req.body;

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            status,
            userId: req.user.id,
        });

        return res.status(201).json({
            success: true,
            message: 'Task created successfully!',
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

const getAllTasks = async (req, res, next) => {
    try {
        const {
            priority,
            status,
            startDate,
            endDate,
            sortBy = 'dueDate',
            order = 'ASC',
        } = req.query;

        const whereCondition = {
            userId: req.user.id,
        };

        if (priority) {
            whereCondition.priority = priority;
        }

        if (status) {
            whereCondition.status = status;
        }

        const dateRange = {};

        if (startDate) {
            dateRange[Op.gte] = startDate;
        }

        if (endDate) {
            dateRange[Op.lte] = endDate;
        }

        if (Object.keys(dateRange).length > 0) {
            whereCondition.dueDate = dateRange;
        }
        const allowedSortFields = {
            duedate: 'dueDate',
            priority: 'priority',
        };

        const allowedOrders = ['ASC', 'DESC'];

        const sortOrderValue = order.toUpperCase();
        const sortByValue = sortBy.toLowerCase();

        if (!allowedSortFields[sortByValue] || !allowedOrders.includes(sortOrderValue)) {
            return next({
                statusCode: 400,
                message: 'Invalid sorting field or order',
            });
        }

        const tasks = await Task.findAll({
            where: whereCondition,
            order: [[allowedSortFields[sortByValue], sortOrderValue]],
        });

        return res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks,
        });
    } catch (error) {
        return next(error);
    }
};

const getTaskById = async (req, res, next) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findOne({
            where: {
                id: taskId,
                userId: userId,
            },
        });

        if (!task) {
            return next({
                statusCode: 404,
                message: 'Task not found',
            });
        }

        return res.status(200).json({
            success: true,
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

const updatetaskById = async (req, res, next) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findOne({
            where: {
                id: taskId,
                userId: userId,
            },
        });

        if (!task) {
            return next({
                statusCode: 404,
                message: 'Task not found',
            });
        }

        const { newTitle, newDescription, newPriority, newDueDate, newStatus } = req.body;

        await task.update({
            title: newTitle ?? task.title,
            description: newDescription ?? task.description,
            priority: newPriority ?? task.priority,
            dueDate: newDueDate ?? task.dueDate,
            status: newStatus ?? task.status,
        });

        return res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

const deleteTaskById = async (req, res, next) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findOne({
            where: {
                id: taskId,
                userId: userId,
            },
        });

        if (!task) {
            return next({
                statusCode: 404,
                message: 'Task not found',
            });
        }

        await task.destroy();

        return res.status(200).json({
            success: true,
            message: 'task deleted successfully',
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updatetaskById,
    deleteTaskById,
};
