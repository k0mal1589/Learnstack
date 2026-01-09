import express from "express";
import { takefeedback } from "../controller/feedback.controller.js";

const router = express.Router();

router.post("/contact", takefeedback);

export default router;
