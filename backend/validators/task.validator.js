const joi = require('joi');

const createTaskSchema = joi.object({
    title: joi.string().min(3).max(100).required(),
    description: joi.string().allow('').optional(),
    priority: joi.string().valid('low', 'medium', 'high').required(),
    dueDate: joi.date().iso().required(),
    status: joi.string().valid('pending', 'completed').required(),
});

const updatetaskSchema = joi
    .object({
        title: joi.string().min(3).max(100).required(),
        description: joi.string().allow('').optional(),
        priority: joi.string().valid('low', 'medium', 'high').required(),
        dueDate: joi.date().iso().required(),
        status: joi.string().valid('pending', 'completed').required(),
    })
    .min(1);

module.exports = { createTaskSchema, updatetaskSchema };
