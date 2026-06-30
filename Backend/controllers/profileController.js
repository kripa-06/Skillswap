import User from "../models/User.js";

// =======================
// Update Profile
// =======================
export const updateProfile = async (req, res) => {
  try {
    const {
      userId,
      bio,
      location,
      skillsOffered,
      skillsWanted,
      profileImage,
    } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        bio,
        location,
        skillsOffered,
        skillsWanted,
        profileImage,
      },
      {
        returnDocument: "after",
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// =======================
// Get One Profile
// =======================
export const getProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// =======================
// Get All Users
// =======================
export const getAllUsers = async (req, res) => {
  try {
    const { currentUser } = req.query;

    const query = currentUser
      ? { _id: { $ne: currentUser } }
      : {};

    const users = await User.find(query).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// =======================
// Search Users By Skill
// =======================
export const searchUsers = async (req, res) => {
  try {
    const { skill, currentUser } = req.query;

    const query = {};

    if (currentUser) {
      query._id = { $ne: currentUser };
    }

    if (skill && skill.trim() !== "") {
      query.skillsOffered = {
        $regex: skill,
        $options: "i",
      };
    }

    const users = await User.find(query).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};