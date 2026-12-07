const { Task } = require('../models');
const { Op } = require('sequelize')

const createTask = async (req, res) => {
    try {

        const { title, description, priority, dueDate, status, userId } = req.body;

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            status,
            userId: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: 'Task created successfully!',
            data: task
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAllTasks = async (req, res) => {
    try {
        const { priority, status, dueData, startDate, endDate, sortBy, order } = req.query;

        console.log(sortBy);
        console.log(order)

        const whereCondition = {
            userId: req.user.id,
            dueDate:[]
        }

        if (priority) {
            whereCondition.priority = priority
        }

        if (status) {
            whereCondition.status = status
        }

        if(startDate){
            whereCondition.dueDate = {
                [Op.gte]:startDate
            }
        }

        if(endDate){
            whereCondition.dueDate = {
                [Op.lte]:endDate
            }
        }

        console.log(whereCondition);

        const tasks = await Task.findAll({
            where: whereCondition,
            order:[['sortBy','order']]
        });

        return res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getTaskById = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findOne({
            where: {
                id: taskId,
                userId: userId
            }
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: task
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const updatataskById = async (req, res) => {
    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findOne({
            where: {
                id: taskId,
                userId: userId
            }
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        const { newTitle, newDescription, newPriority, newDueDate, newStatus } = req.body;

        await task.update({
            title: newTitle || task.title,
            description: newDescription || task.description,
            priority: newPriority || task.priority,
            dueDate: newDueDate || task.dueDate,
            status: newStatus || task.status,
        });

        return res.status(200).json({
            success: true,
            message: 'Task updated successfully!',
            data: task
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Unable to update task',
            error: error.message
        });
    }
}

const deleteTaskById = async (req, res) => {

    try {
        const taskId = req.params.id;
        const userId = req.user.id;

        const task = await Task.findOne({
            where: {
                id: taskId,
                userId: userId
            }
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        await task.destroy();

        return res.status(201).json({
            success: true,
            message: 'task deleted successfully',
            data: task
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to delete task',
            error: error.message
        });
    }
}

module.exports = { createTask, getAllTasks, getTaskById, updatataskById, deleteTaskById };