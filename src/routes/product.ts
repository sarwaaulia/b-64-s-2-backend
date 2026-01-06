import express from "express";
import {
	createProduct,
	getProducts,
	getProductbyId,
	deleteProduct,
    updateProduct,
} from "../controllers/product";

const router = express.Router();

router.get("/products", getProducts);

router.post("/products", createProduct);

router.get("/products/:id", getProductbyId);

router.put("/products/:id", updateProduct)

router.delete("/products/:id", deleteProduct);

export default router;
