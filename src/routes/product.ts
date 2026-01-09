import express from "express";
import { authenticate, authorize } from "../middlewares/auth";
import { handleLogin, handleRegister } from "../controllers/user";
import { createProduct, updateProduct } from "../controllers/product";

const router = express.Router()

router.post("/register", handleRegister)

router.post("/suppliers/login", handleLogin )

router.get("/suppliers/products", authenticate, (req, res) => {
    res.json({message: `finally loggedin`})
})

router.post("/products/add", createProduct)

router.put("/products/add/:id", updateProduct)

export default router;