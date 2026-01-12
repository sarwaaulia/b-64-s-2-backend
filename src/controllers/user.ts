import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/user";
import { registerSchema, loginSchema } from "../validation/user";

export const handleRegister = async (req: Request, res: Response) => {
	try {
		const { error } = registerSchema.validate(req.body);
		if (error) {
			res.status(400).json({ message: error.message });
			return;
		}

		const { email, password } = req.body;
		const user = await registerUser(email, password);

		res.status(201).json({ message: `user registered`, user });
	} catch (error: any) {
		res.status(400).json({ message: error.message });
	}
};

interface UserData {
    id: number;
    email: string;
    role: string;
}

export const handleLogin = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body; 

        const rawUser = await loginUser(email, password);
        
        if (!rawUser) {
            return res.status(401).json({ message: "wrong credential" });
        }

        // Simpan ke session
        req.session.userId = rawUser.id;
        req.session.role = rawUser.role;

        req.session.save((err) => {
            if (err) return res.status(500).json({ message: "failed" });

            const { password: _, ...safeUserData } = rawUser as any; 
            
            return res.json({ 
                message: "Login success", 
                user: safeUserData 
            });
        });

    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};