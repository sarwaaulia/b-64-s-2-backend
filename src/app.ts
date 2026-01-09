import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import router from "./routes/auth";

const app = express()
const PORT = process.env.PORT   || 2900

app.use(express.json())

app.use("/auth", router)

app.listen(PORT, () => {
    console.log(`server is running now day 5!`)
})