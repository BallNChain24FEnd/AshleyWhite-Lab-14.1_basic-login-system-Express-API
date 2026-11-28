// Configure environment variables
import "dotenv/config";

// Import required packages
import express from "express";
import mongoose from "mongoose";

// Import our user router
import userRoutes from "./routes/userRoutes.js";

// Create the Express application
const app = express();

// Allow Express to read JSON request bodies
app.use(express.json());

// Set the server port
const PORT = process.env.PORT || 3018;

// Welcome route
app.get("/", (req, res) => {
  res.send("Welcome to our Authentication API!");
});

// Connect user routes to the application
app.use("/api/users", userRoutes);

// Connect to MongoDB and start the server
async function startServer() {
  try {
    // Check required environment variables
    if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
      throw new Error("Missing MONGO_URI or JWT_SECRET in .env");
    }

    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB!");

    // Start Express after connecting to MongoDB
    app.listen(PORT, () => {
      console.log(
        "Server running at http://localhost:" + PORT
      );
    });
  } catch (error) {
    console.error("Could not start server:", error.message);
    process.exitCode = 1;
  }
}

// Start the application
startServer();
