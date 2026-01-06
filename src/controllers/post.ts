import prisma from "../connection/client";
import { Request, Response } from "express";

export const getPosts = async (req: Request, res: Response) => {
	try {
		const posts = await prisma.post.findMany();

		if (posts.length === 0) {
			return res.status(404).json({ message: `you havent add post` });
		} else {
			res.status(200).json({
				message: `get all postss successfully!`,
				data: posts,
			});
		}
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};

export const createPost = async (req: Request, res: Response) => {
	try {
		const { title, content, authorId } = req.body;

		const post = await prisma.post.create({
			data: { title, content, authorId },
		});
		res.status(201).json({
			message: `create new post successfully!`,
			data: post,
		});
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};

export const getPostId = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);

		// post itu punya author(pembuatnya), dan setiap author biasanya punya banyak post
		const post = await prisma.post.findMany({
			where: { id },
			// di setiap post ada info authornya & kapan di buat
			include: {
				author: {
					// info yang biasanya ada di setiap postingan
					select: {
						name: true,
						createdAt: true,
					},
				},
			},
		});

		if (post.length === 0) {
			return res.status(404).json({ message: `you havent add post` });
		} else {
			return res.status(200).json({
				message: `get post ID ${id} successfully!`,
				data: post,
			});
		}
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};

export const updatePost = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const { title, content } = req.body;

		const post = await prisma.post.update({
			where: { id },
			data: { title, content },
		});

		res.status(200).json({
			message: `updated post ID ${id} successfully!`,
			data: post,
		});
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};

export const deletePost = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);

		const post = await prisma.post.delete({
			where: { id },
		});

		res.status(200).json({
			message: `deleted post ID ${id} successfully!`,
			data: post,
		});
	} catch (error) {
		res.status(500).json({ error: `internal server error` });
	}
};
