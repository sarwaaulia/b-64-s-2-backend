import express from "express";
import { authenticate, authorize } from "../middlewares/auth";
import { handleLogin, handleRegister } from "../controllers/auth";
import upload  from "../utils/multer";
import limiter from "../middlewares/limit";
import cors from "cors";

const router = express.Router();
 
export const corsOptions = {
  origin: 'http://localhost:2900/auth/upload-profile-picture',
  optionsSuccessStatus: 200
}

router.post("/upload-profile-picture", upload.single("profile"), handleRegister);

router.post("/login/upload-profile-picture", cors(corsOptions), limiter, handleLogin);

router.get("/admin", authenticate, authorize(["admin"]), (req, res) => {
	res.json({ message: `this is for admin` });
});

export default router;