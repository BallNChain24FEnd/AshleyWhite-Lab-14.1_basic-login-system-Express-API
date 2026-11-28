import { Router } from "express";
import User from "../models/User.js";

// Create a router for user-related endpoints
const router = Router();

// POST /api/users/register
// Register a new user
router.post("/register", async (req, res) => {
  try {
    // Get the information from the request body
    const { username, email, password } = req.body;

    // Check that all required fields were provided
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email, and password are required.",
      });
    }

    // Check whether the email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "A user with this email already exists.",
      });
    }

    // Create a new user document
    const user = new User({
      username,
      email,
      password,
    });

    // Save the user to MongoDB
    // The pre-save hook automatically hashes the password
    await user.save();

    // Return user information without the password
    const userData = {
      _id: user._id,
      username: user.username,
      email: user.email,
    };

    // Respond with HTTP 201 Created
    res.status(201).json({
      message: "User registered successfully!",
      user: userData,
    });

  } catch (error) {
    // Handle duplicate username or email errors
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Username or email already exists.",
      });
    }

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid registration information.",
      });
    }

    // Handle unexpected server errors
    console.error("Registration error:", error.message);

    res.status(500).json({
      message: "An error occurred during registration.",
    });
  }
});

export default router;
