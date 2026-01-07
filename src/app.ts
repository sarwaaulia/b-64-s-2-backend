import express from "express";
import postRoute from "./routes/post"

const app = express()
const PORT = 3005

app.use(express.json())
app.use("/api/v1", postRoute)


app.listen(PORT, () => {
    console.log(`server is runnig now yes!`)
})