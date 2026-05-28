import express from "express";
import { createRoom, getRoom, joinRoom, getUserRooms } from "../controller/room.controller.js";
import secureRoute from "../middleware/secureRoute.js";

const router = express.Router();

router.post("/create", secureRoute, createRoom);
router.post("/join", secureRoute, joinRoom);
router.get("/history", secureRoute, getUserRooms);
router.get("/:id", secureRoute, getRoom);

export default router;
