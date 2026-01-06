import express from "express";
import userRoute from "./routes/user"
import postRoute from "./routes/post"

const app = express()
const PORT = 2005

app.use(express.json())

app.use("/api/v1", userRoute)
app.use("/api/v2", postRoute)

app.listen(PORT, () => {
    console.log(`server is running ya!`)
})
