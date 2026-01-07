import express from "express";
import productRoute from "./routes/product"
import orderRoute from "./routes/order"

const app = express()
const PORT = 3500

app.use(express.json())

app.use("/api/v1", productRoute)
app.use("/api/v1", orderRoute)

app.listen(PORT, () => {
    console.log(`server is running now day 3!`)
})