import express from "express";
import { getMessages, sendMessage, saveRoomMessage } from "../controller/message.controller.js";
import secureRoute from "../middleware/secureRoute.js";

const router = express.Router();

router.get("/get/:id", secureRoute, getMessages);
router.post("/send/:id", secureRoute, sendMessage);
router.post("/save-room", secureRoute, saveRoomMessage);

export default router;
