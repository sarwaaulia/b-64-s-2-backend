import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import router from "./routes/product"

const app = express()
const PORT = process.env.PORT  

app.use(express.json())

app.use("/", router)

app.listen(PORT, () => {
    console.log(`server is running now day 5!`)
})