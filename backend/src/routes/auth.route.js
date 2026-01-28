import express from "express";
import { login, signup, me, logout } from "../controllers/auth.controller.js";
import protectRoute from "../middlewares/protectRoute.middleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/signup", signup);
router.get("/me", protectRoute, me);
router.post("/logout", logout);

export default router;