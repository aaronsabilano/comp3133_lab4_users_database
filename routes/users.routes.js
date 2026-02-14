const express = require("express");
const User = require("../models/User");

const router = express.Router();

/**
 * POST /users
 * Creates ONE user in MongoDB (validations run automatically).
 */
router.post("/", async (req, res) => {
  try {
    const createdUser = await User.create(req.body);

    return res.status(201).json({
      message: "User created successfully",
      user: createdUser
    });
  } catch (err) {
    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({
        message: "Validation failed",
        errors
      });
    }

    // Duplicate email (unique)
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Duplicate key error",
        errors: ["Email must be unique (this email already exists)"]
      });
    }

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
});

module.exports = router;
