import { Router } from "express";
import jwt from "jsonwebtoken";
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

// POST /api/users/login
// Log in an existing user
router.post("/login", async (req, res) => {
  try {
    // Get the email and password from the request
    const { email, password } = req.body;

    // Check that both fields were provided
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    // Find the user by email
    const user = await User.findOne({ email });

    // Check whether the user exists
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }

    // Compare the entered password with the stored hash
    const validPassword = await user.isCorrectPassword(password);

    // Reject an incorrect password
    if (!validPassword) {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }

    // Create a signed JSON Web Token
    const token = jwt.sign(
      {
        _id: user._id.toString(),
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Return the token and safe user information
    res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (error) {
    // Handle unexpected server errors
    console.error("Login error:", error.message);

    res.status(500).json({
      message: "An error occurred during login.",
    });
  }
});

export default router;
