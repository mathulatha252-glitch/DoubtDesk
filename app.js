require("dotenv").config();
console.log(process.env.MONGO_URI ? "TRUE" : "FALSE");

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const cors = require("cors");
app.use(cors());

app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });
    const PORT = 5000;
    const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);
const doubtRoutes = require("./routes/doubts");
app.use("/doubts", doubtRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
