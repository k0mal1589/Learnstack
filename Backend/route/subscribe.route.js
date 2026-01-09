import express from "express";
import { subscribeUser } from "../controller/subscribe.controller.js";

const router = express.Router();

router.post("/", subscribeUser);

export default router;
