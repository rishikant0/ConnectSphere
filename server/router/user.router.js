import express from "express";
import { SignUp, Login, Logout, getProfile, getAllUsers, getDashboardStats } from "../controller/User.controller.js";
import secureRoute from "../middleware/secureRoute.js";

const router = express.Router();

router.post("/register", SignUp);
router.post("/login", Login);
router.post("/logout", Logout);
router.get("/profile", secureRoute, getProfile);
router.get("/stats", secureRoute, getDashboardStats);
router.get("/allusers", secureRoute, getAllUsers);

export default router;