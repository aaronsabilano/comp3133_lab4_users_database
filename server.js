require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const usersRouter = require("./routes/users.routes"); // ✅ load your routes file

const app = express();
app.use(express.json());

// ✅ Test route (browser)
app.get("/", (req, res) => {
  res.json({ message: "Server is working" });
});

// ✅ Mount router so POST /users works
app.use("/users", usersRouter);
console.log("✅ Users router mounted at: /users");

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
