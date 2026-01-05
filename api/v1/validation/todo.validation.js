import Joi from 'joi';

export const createToDoSchema = Joi.object({
    title: Joi.string().min(3).required()
})

export const updateToDoSchema = Joi.object({
    title: Joi.string().min(3).optional(),
    completed: Joi.boolean().optional()
})