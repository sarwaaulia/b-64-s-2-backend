import express from "express";
import { authenticate, authorize } from "../middlewares/auth";
import { handleLogin, handleRegister } from "../controllers/user";
import { createProduct, updateProduct } from "../controllers/product";
import upload  from "../utils/multer";
import limiter from "../middlewares/limit";
import cors from "cors";

const router = express.Router()

export const corsOptions = {
  origin: 'http://localhost:2800/products/upload-image',
  optionsSuccessStatus: 200
}

router.post("/register", handleRegister)

router.post("/suppliers/login", cors(corsOptions), limiter, handleLogin)

router.get("/suppliers/products", authenticate, (req, res) => {
    res.json({message: `finally loggedin`})
})

router.post("/products/add", createProduct)

router.put("/products/add/:id", updateProduct)

router.post("/products/upload-image", upload.single("image"), createProduct)


export default router;