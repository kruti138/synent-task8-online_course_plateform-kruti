import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

/* Middleware */
app.use(express.json());
app.use(cors());
app.use(cookieParser());

/* Test Route */
app.get("/", (req, res) => {
  res.send("API Running...");
});

/* Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On ${PORT}`);
});