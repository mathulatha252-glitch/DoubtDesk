
const express = require("express");
const router = express.Router();

const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const supportedLanguages = [
    "English",
    "Tamil",
    "Hindi",
    "Malayalam",
    "French",
    "German"
];

// Signup API
router.post("/signup", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            preferredLanguage
        } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const language = preferredLanguage || "English";

        if (!supportedLanguages.includes(language)) {
            return res.status(400).json({
                message: "Unsupported language"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            preferredLanguage: language
        });

        res.status(201).json({
            message: "Signup successful!",
            userId: user._id,
            preferredLanguage: user.preferredLanguage
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Login API
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful!",
            token,
            name: user.name,
            preferredLanguage: user.preferredLanguage || "English"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get logged-in student details
router.get("/me", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "No token provided"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            name: user.name,
            email: user.email,
            preferredLanguage: user.preferredLanguage || "English"
        });

    } catch (error) {
        res.status(401).json({
            message: "Invalid token"
        });
    }
});

// Update preferred language API
router.put("/language", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "No valid token provided"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const { preferredLanguage } = req.body;

        if (!supportedLanguages.includes(preferredLanguage)) {
            return res.status(400).json({
                message: "Unsupported language"
            });
        }

        const user = await User.findByIdAndUpdate(
            decoded.id,
            { preferredLanguage },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Language updated successfully!",
            preferredLanguage: user.preferredLanguage
        });

    } catch (error) {
        res.status(401).json({
            message: "Invalid token"
        });
    }
});

module.exports = router;