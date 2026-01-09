import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth";
import { registerSchema, loginSchema } from "../validation/auth";


export const handleRegister = async(req: Request, res: Response) => {
    try {
        const {error} = registerSchema.validate(req.body)
        if(error) {
            res.status(400).json({message: error.message})
            return;
        }

        const {email, password} = req.body;
        const user = await registerUser(email, password)
        res.status(201).json({message: `user registered`, user})
    } catch (error: any) {
        res.status(400).json({message: error.message})
    }
}

export const handleLogin = async(req: Request, res: Response) => {
    try {
        const {error} = loginSchema.validate(req.body);
        if(error) {
            res.status(400).json({message: error.message})
            return;
        }
        console.log(req.body)
        const {email, password} = req.body;

        const user = await loginUser(email, password)
        res.json({message: `login success`, ...user})
    } catch (error: any) {
        res.status(401).json({message: error.message})
    }
}