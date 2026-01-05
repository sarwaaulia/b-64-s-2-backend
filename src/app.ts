import express from "express";
import route from "./routes/post";

const app = express();
const port = 2000;

app.use(express.json());

app.use("/api/v1", route);

app.listen(port, () => {
	console.log(`server running!`);
});
