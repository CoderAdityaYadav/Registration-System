import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function protectRoute(req, res, next) {
    try {
        const token = req.cookies.jwt;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not Authorized - No token",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        const user = await User.findById(decoded.userId).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }

        req.user = user;
        next(); // ✅ only reached if everything is valid
    } catch (error) {
        console.log("protectRoute error:", error.message);
        return res.status(401).json({
            success: false,
            message: "Invalid Token",
        });
    }
}
