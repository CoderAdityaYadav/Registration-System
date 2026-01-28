import express from "express"
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.route.js"
import connectDB from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

dotenv.config();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials:true,
}));

app.use("/auth", authRoutes);
app.use("/health", (req, res) => {
    try {
        res.status(200).json({ success: true, message: "Backend is running properly." });
    } catch (error) {
        console.log({ success: false, message: error.message });
        res.status(200).json({ success: false, message: "Backend in not running properly." });
    }
})

app.listen(PORT, () => {
    connectDB();
    console.log("Server is running on PORT:", PORT);
})