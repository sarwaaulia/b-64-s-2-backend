import express from "express";
import { getOrderSummary, getProducts } from "../controllers/product";

const router = express.Router()

router.get("/products", getProducts)
router.get("/orders/summary", getOrderSummary)

export default router;