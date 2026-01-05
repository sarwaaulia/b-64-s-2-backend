import express from "express";
import {
	getOrders,
	createOrder,
	orderById,
	deleteOrder,
    updateOrder,
} from "../controllers/orders";

const router = express.Router();

router.get("/orders", getOrders);

router.post("/orders", createOrder);

router.get("/orders/:id", orderById);

router.put("/orders/:id", updateOrder)

router.delete("/orders/:id", deleteOrder);

export default router;
