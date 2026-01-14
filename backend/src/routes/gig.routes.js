import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { createGig, getGigs } from "../controllers/gig.controller.js";

const router = express.Router();

router.get("/", getGigs);
router.post("/", authMiddleware, createGig);

export default router;
