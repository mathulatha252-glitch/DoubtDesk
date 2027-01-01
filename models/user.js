
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    role: {
        type: String,
        enum: ["student", "mentor"],
        default: "student"
    },

    preferredLanguage: {
        type: String,
        enum: ["English", "Tamil", "Hindi", "Malayalam", "French", "German"],
        default: "English"
    }
});

module.exports = mongoose.model("User", userSchema);
