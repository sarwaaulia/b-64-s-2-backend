import express from "express";
import {
	deleteStock,
	getStocks,
	stockId,
	updateStock,
} from "../controllers/stock";

const router = express.Router();

router.get("/stocks", getStocks);

router.get("/stocks/:id", stockId);

router.delete("/stocks/:id", deleteStock);

router.post("/suppliers/stocks", updateStock);

export default router;
