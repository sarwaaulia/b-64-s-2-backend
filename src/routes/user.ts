import express from "express";
import {
	createUser,
	deleteUser,
	getUserId,
	getUsers,
	updateUser,
} from "../controllers/user";

const router = express.Router();

router.get("/users", getUsers);

router.post("/users", createUser);

router.get("/user/:id", getUserId);

router.put("/user/:id", updateUser);

router.delete("/user/:id", deleteUser);

export default router;
