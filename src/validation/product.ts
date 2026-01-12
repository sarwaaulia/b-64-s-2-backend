import Joi from "joi";
import { uploadFile } from "./uploadFile";

export const productSchema = Joi.object({
    name: Joi.string().min(3).required().messages({'string.min': 'minimum product name 3 character'}),
    price:  Joi.number().min(0).required().messages({'number.min': 'product price cannot be negaitve'}),
    quantity: Joi.number().required(),
    image: uploadFile,
    supplierId: Joi.number().required()
})