import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  submitBid,
  getBidsForGig,
} from "../controllers/bid.controller.js";
import { hireBid } from "../controllers/hire.controller.js";

const router = express.Router();

router.post("/", authMiddleware, submitBid);
router.get("/:gigId", authMiddleware, getBidsForGig);

// 🔥 HIRE ROUTE
router.patch("/:bidId/hire", authMiddleware, hireBid);

export default router;
