import express from "express";
import { commentSumm, getComment, getPosts } from "../controllers/post";

const router = express.Router()

router.get("/posts", getPosts)

router.get("/posts/:id/comments", getComment)

router.get("/posts/comments-summary", commentSumm)

export default router;