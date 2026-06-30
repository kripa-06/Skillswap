import express from "express";
import {
  updateProfile,
  getProfile,
  getAllUsers,
  searchUsers,
} from "../controllers/profileController.js";

const router = express.Router();

// ==========================
// Update Profile
// ==========================
router.put("/update", updateProfile);

// ==========================
// Browse Users
// IMPORTANT: These routes must come BEFORE /:userId
// ==========================
router.get("/users", getAllUsers);
router.get("/search", searchUsers);

// ==========================
// Get Single User Profile
// ==========================
router.get("/:userId", getProfile);

export default router;