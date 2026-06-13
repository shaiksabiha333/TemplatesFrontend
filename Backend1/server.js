require("dotenv").config();
console.log(process.env);
console.log("MONGO_URI:", process.env.MONGO_URI);
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use(
  "/api/templates",
  require("./routes/templateRoutes")
);

// Test Route
app.get("/", (req, res) => {
  res.send("MailNova Backend Running");
});
// Add this API route
app.get("/api/users", (req, res) => {
  res.json([{ name: "Sabiha" }]);
});
// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
  console.log("MONGO_URI:", process.env.MONGO_URI);
});