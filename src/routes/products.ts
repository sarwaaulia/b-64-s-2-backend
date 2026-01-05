import express from "express";
import {
	getProducts,
	createProduct,
	productById,
    updateProduct,
    deleteProduct,
} from "../controllers/products";

const router = express.Router();

router.get("/products", getProducts);

router.post("/products", createProduct);

router.get("/products/:id", productById);

router.put("/products/:id", updateProduct)

router.delete("/products/:id", deleteProduct)

export default router;
