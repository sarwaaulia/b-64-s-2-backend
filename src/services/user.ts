// schema
import bcrypt from "bcrypt";
import prisma from "../prisma/client";
import { signToken } from "../utils/jwt";

export async function registerUser(email: string, password: string) {
	if (!email.match(/@/) || password.length < 5) {
		throw new Error("email or password are invalid");
	}

	const hashedPass = await bcrypt.hash(password, 10);

	const userExist = await prisma.user.findUnique({ where: { email } });
    if(userExist) throw new Error("user already exist");
    
	const user = await prisma.user.create({
		data: {
			email,
			password: hashedPass,
		},
	});
	return { id: user.id, email: user.email };
}

export async function loginUser(email: string, password: string) {
	const user = await prisma.user.findUnique({ where: { email } });

	if(!user?.password) {
		throw new Error("password didnt match")
	}
	return user;
}
