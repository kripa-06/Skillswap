import express from "express";
import {
  sendRequest,
  getIncomingRequests,
  getSentRequests,
  updateRequestStatus,
} from "../controllers/requestController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ======================
// Test Route
// ======================
router.get("/test", (req, res) => {
  res.json({
    message: "✅ Request routes are working!",
  });
});

// ======================
// Send Request
// ======================
router.post("/send", authMiddleware, sendRequest);

// ======================
// Incoming Requests
// ======================
router.get("/incoming/:userId", authMiddleware, getIncomingRequests);

// ======================
// Sent Requests
// ======================
router.get("/sent/:userId", authMiddleware, getSentRequests);

// ======================
// Accept / Reject Request
// ======================
router.put("/status/:requestId", authMiddleware, updateRequestStatus);

export default router;