import Joi from "joi";

export const registerSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(5).required(),
    role: Joi.string().valid('SUPPLIER', 'SUPERSUPPLIER').required()
})

export const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
    role: Joi.string().valid('SUPPLIER', 'SUPERSUPPLIER').required()
})