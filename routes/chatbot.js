
const express = require("express");
const router = express.Router();
const ai = require("../config/gemini");
const authMiddleware = require("./middleware/auth");

router.post("/", authMiddleware, async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a message"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: message.trim()
        });

        res.json({
            reply: response.text
        });

    } catch (error) {
        console.error("Chatbot Error:", error);

        res.status(500).json({
            message: "AI chatbot error",
            error: error.message
        });
    }
});

module.exports = router;
