import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";

declare module "express-session" {
  interface SessionData {
    userId: number;
    role: string;
  }
}

export function authenticate(req: Request, res:Response, next: NextFunction){
if (req.session && req.session.userId) {
    next()
  } else {
    res.status(401).json({ message: "unauthorized" });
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