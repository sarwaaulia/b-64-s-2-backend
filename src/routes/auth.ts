import express from "express";
import { authenticate, authorize } from "../middlewares/auth";
import { handleLogin, handleRegister } from "../controllers/auth";

const router = express.Router()

router.post("/register", handleRegister)

router.post("/login", handleLogin)

router.get("/me", authenticate, (req, res) => {
    res.json({message: `protected route`})
})

router.get("/admin", authenticate, authorize(["admin"]), (req, res) => {
    res.json({message: `this is for admin`})
})

export default router;