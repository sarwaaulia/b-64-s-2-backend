import express from "express";
import {
	createPost,
	deletePost,
	getPostId,
	getPosts,
    updatePost,
} from "../controllers/post";

const router = express.Router();

router.get("/posts", getPosts);

router.post("/posts", createPost);

router.get("/post/:id", getPostId);

router.put("/post/:id", updatePost)

router.delete("/post/:id", deletePost);

export default router;
