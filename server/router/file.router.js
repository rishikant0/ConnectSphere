import express from "express";
import { uploadFile } from "../controller/file.controller.js";
import secureRoute from "../middleware/secureRoute.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", secureRoute, upload.single("file"), uploadFile);

export default router;
