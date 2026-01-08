import express from "express";
import router from "./routes/stock"

const app = express();
const PORT = process.env.PORT || 1500;

app.use(express.json());

app.use("/api/v1", router)

app.listen(PORT, () => {
	console.log(`server is running now checkpoint 2`);
});
