import Joi from "joi";

export const uploadFile = Joi.object({
    filename: Joi.string().required(),
    originalname: Joi.string().required(),
    encoding: Joi.string().required(),
    mimetype: Joi.string().valid("image/jpeg", "image/jpg", "image/webp").required().messages({
      "any.only": "JPEG, PNG, atau WEBP file type only",
    }),
    size: Joi.number().max(2 * 1024 * 1024).required().messages({
      "number.only": "maximum size 2mb",
    })
})