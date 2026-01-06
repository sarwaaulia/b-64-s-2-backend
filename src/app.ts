import dotenv from 'dotenv';
dotenv.config(); 
import express from "express";
import productRoute from "./routes/product"

const app = express()
const PORT = 3100

app.use(express.json())

app.use("/api/v1", productRoute)

app.listen(PORT, () => {
    console.log(`server is running!`)
})