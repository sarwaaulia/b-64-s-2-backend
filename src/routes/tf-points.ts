import express  from "express";
import { getUserPoints, transferPoints } from "../controllers/tf-points";

const router = express.Router()

router.post("/transfer-points", transferPoints)
router.get("/transfer-points/:id", getUserPoints)

export default router;