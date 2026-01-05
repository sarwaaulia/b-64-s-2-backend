import { Request, Response } from "express";
import { posts, Post } from "../models/post";

// read all posts
export const getPosts = (req: Request, res: Response) => {
	res.status(200).json(posts);
};

export const createPost = (req: Request, res: Response) => {
	try {
		const { title, content } = req.body;

		const newPost: Post = {
			id: posts.length + 1,
			title,
			content,
		};

		posts.push(newPost);
		res.status(200).send({
			message: `create new data successfully!`,
			data: newPost,
		});
	} catch (error) {
		res.status(400).send({ message: `failed create a new data` });
	}
};

export const deletePost = (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10)
    if(!id) return res.status(400).send({message: `invalid id`})

    try {
        const index = posts.findIndex(p => p.id === id)
        if(index === -1) {
            return res.status(404).send({message: `post not found`})
        }

        const deletedPost = posts.splice(index, 1)
        res.status(200).send({
            message: `deleted post ${id} successfully!`, 
            data: deletedPost})
    } catch (error) {
        res.status(400).send(error)
    }
}