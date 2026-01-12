import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import router from "./routes/product"
import path from "path";
import cors from "cors";
import limiter from "./middlewares/limit";
import session from 'express-session';

const app = express()
const PORT = process.env.PORT  

app.use(express.json())
app.use(limiter)

app.use(cors());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(session({
  secret: 'secret-key',
  resave: false,               
  saveUninitialized: false,    
  cookie: { 
    secure: false,            
    httpOnly: true,            
    maxAge: 24 * 60 * 60 * 1000 
  }
}));

app.use("/", router)

app.listen(PORT, () => {
    console.log(`server is running now day 5!`)
})