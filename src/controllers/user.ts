import prisma from "../connection/client";
import { Request, Response } from "express";

// get all user
export const getUsers = async (req: Request, res: Response) => {
	try {
		const users = await prisma.user.findMany();

		if (users.length === 0) {
			return res.status(404).json({ message: `you havent create account` });
		} else {
			return res.status(200).json({
				message: `get all users successfully!`,
				data: users,
			});
		}
	} catch (error) {
		res.status(500).json({ error: `cannot get users` });
	}
};

export const createUser = async (req: Request, res: Response) => {
	try {
		const { email, name } = req.body;
		if (!email || !name) {
			return res.status(400).json({ message: `fields is required` });
		}

		const user = await prisma.user.create({
			data: { email, name },
		});

		res.status(201).json({
			message: `created new data succsessfully!`,
			data: user,
		});
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};

export const getUserId = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const user = await prisma.user.findUnique({
			// ambil user id dan
			where: { id },
			include: {
				//  setiap user punya post
				posts: {
					select: {
						content: true,
					},
				},
			},
		});

		
		if (user) {
			res.status(200).json({
				message: `get user ID ${id} successfully!`,
				data: user,
			});
		} else {
			res.status(404).json({ message: `user not found` });
		}
	} catch (error) {
		res.status(500).json({
			error: `internal server error`,
		});
	}
};

export const updateUser = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);

		const { email, name } = req.body;

		const user = await prisma.user.update({
			where: { id },
			data: { email, name },
		});

		return res.status(200).json({
			message: `updated ID ${id} successfully!`,
			data: user,
		});
	} catch (error) {
		res.status(500).json({ message: `internal server error` });
	}
};

export const deleteUser = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);

		const user = await prisma.user.delete({
			where: { id },
		});

		res.status(200).json({
			message: `deleted ID ${id} successfully!`
		});
	} catch (error) {
		res.status(500).json({
			error: `internal server error`,
		});
	}
};
