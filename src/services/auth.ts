import bcrypt from "bcrypt";
import prisma from "../prisma/client";
import { signToken } from "../utils/jwt";

export async function registerUser(email: string, password: string, profile: string) {
	if (!email.match(/@/) || password.length < 6) {
		throw new Error("invalid email or passsword");
	}

	const hashed = await bcrypt.hash(password, 10);

	const user = await prisma.user.create({
		data: {
			email,
			password: hashed,
			profile,
		},
	});
	console.log(user)

	return { id: user.id, email: user.email, profile };
}

export async function loginUser(email: string, password: string, profile: any) {
	const user = await prisma.user.findUnique({ where: { email } });
	if (!user) throw new Error("user has not been registered");

	const isMatch = await bcrypt.compare(password, user.password);
	if (!isMatch) throw new Error("invlaid password");
console.log("Data user dari DB:", user);
	const token = signToken({ id: user.id, role: user.role, profile });

	return { token, role: user.role, profile };
}