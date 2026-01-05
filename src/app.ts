import express from "express";
import productsRoute from "./routes/products"
import ordersRoute from "./routes/orders"

const app = express()
const port = 3000

app.use(express.json())

app.use("/api/v1", productsRoute)
app.use("/api/v1", ordersRoute)

app.listen(port, () => {
    console.log(`server is running`)
})