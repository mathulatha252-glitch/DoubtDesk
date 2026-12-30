const mongoose = require("mongoose");

const doubtSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    tags: [{
        type: String
    }],
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    answers: [{
        text: String,
        answeredBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        upvotes: {
            type: Number,
            default: 0
        },
        upvotedBy: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }],
        accepted: {
            type: Boolean,
            default: false
        }
    }]
}, { timestamps: true });

module.exports = mongoose.model("Doubt", doubtSchema);