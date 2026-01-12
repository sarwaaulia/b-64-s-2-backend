import dotenv from "dotenv";
dotenv.config();
import express from "express";
import router from "./routes/auth";
import path from "path";
import cors from "cors";
import limiter from "./middlewares/limit";

const app = express();
const PORT = process.env.PORT || 2900;

app.use(limiter)
app.use(express.json());

app.use(cors());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/auth", router);


app.listen(PORT, () => {
	console.log(`server is running now day 5!`);
});
