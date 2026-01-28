import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

function generateToken(userId) {
    return jwt.sign({ userId }, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });
}
function sendToken(res, token) {
    res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV==="production",
        sameSite:process.env.NODE_ENV==="production" ? "none" : "lax",
    })
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json("Fill All Required Details");
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ success: true, message: "User does not exists" });
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) return res.status(400).json({ success: false, message: "Incorrect Password or Email" });
        const token = generateToken(user._id);
        sendToken(res, token);
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.log("Error in login Controller", error.message);
        res.status(500).json("Error in login Controller", error.message);
    }
}

export async function signup(req, res) {
    try {
        const { email, password, gender, name } = req.body;
        if (!email || !password || !gender || !name) {
            return res.status(400).json({ success: false, message: "Fill all required fields" });
        }
        const oldUser = await User.findOne({ email });
        if (oldUser) return res.status(400).json({ success: false, message: "Email already exists" });
        const newUser = await User.create({
            email, password, gender, name
        });
        if (!newUser) return res.status(500).json({ success: true, message: "User was not created.Try again later" });
        const token = generateToken(newUser._id);
        sendToken(res, token);
        res.status(200).json({ success: true, data: newUser });
    } catch (error) {
        console.log("Error in signup Controller", error.message);
        res.status(500).json("Error in signup Controller", error.message);
    }
}


export async function me(req, res) {
    try {
        res.status(200).json({ success: true, user: req.user });
    } catch (error) {
        console.log("Error in me Controller", error.message);
        res.status(500).json({ success: false, message: "Error in me controller" });
    }
}

export async function logout(req, res) {
    try {
        res.clearCookie("jwt");
        res.status(200).json({ success: true, message: "Logout Successfull" });
    } catch (error) {
        console.log("Error in logout Controller", error.message);
        res.status(500).json("Error in logout Controller", error.message);
    }
}