import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";

export function authenticate(req: Request, res:Response, next: NextFunction){
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) {
        res.status(401).json({message: `unauthorized`})
        return;
    }

    try {
        const decoded = verifyToken(token);
        (req as any).user = decoded as any;
        next()
    } catch (error) {
        res.status(401).json({message: `invalid token`})
        return;
    }
}

export function authorize(roles: string[]) {
    return(req: Request, res:Response, next: NextFunction) => {
        const user = (req as any).user

        if(!user || !roles.includes(user.role)){
            res.status(403).json({message: `you dont have an access`})
        }
        next()
    }
}