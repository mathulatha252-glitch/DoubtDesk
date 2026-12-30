
const express = require("express");
const router = express.Router();
const Doubt = require("../models/Doubt");
const authMiddleware = require("./middleware/auth");

// Common words to ignore
const stopWords = [
    "what", "when", "where", "which", "who", "why", "how",
    "this", "that", "with", "from", "explain", "the", "and",
    "for", "are", "is", "was", "were", "a", "an", "about",
    "simple", "words", "please", "tell", "give", "me",
    "define", "meaning", "uses", "features", "write",
    "describe", "briefly", "discuss", "short", "note"
];

// Normalize title for duplicate detection
const normalizeTitle = (text) => {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
        .split(/\s+/)
        .filter(word =>
            word.length > 0 && !stopWords.includes(word)
        )
        .sort()
        .join(" ");
};

// GET - Search doubts
router.get("/search", authMiddleware, async (req, res) => {
    try {
        const keyword = req.query.keyword || "";

        const doubts = await Doubt.find({
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
                { tags: { $regex: keyword, $options: "i" } }
            ]
        }).sort({ createdAt: -1 });

        res.json(doubts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Filter doubts by tag
router.get("/tag/:tag", authMiddleware, async (req, res) => {
    try {
        const tag = req.params.tag;

        const doubts = await Doubt.find({
            tags: { $regex: tag, $options: "i" }
        }).sort({ createdAt: -1 });

        res.json(doubts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Find similar doubts
router.get("/similar", authMiddleware, async (req, res) => {
    try {
        const { title, description } = req.query;

        if (!title && !description) {
            return res.status(400).json({
                message: "Please enter a doubt title or description"
            });
        }

        // Use title as the main topic for similarity
        const searchText = title || "";

        const keywords = searchText
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, "")
            .split(/\s+/)
            .filter(word =>
                word.length > 2 && !stopWords.includes(word)
            );

        if (keywords.length === 0) {
            return res.json({
                message: "No similar doubts found",
                similarDoubts: []
            });
        }

        // Find doubts matching meaningful title keywords
        const conditions = keywords.map(word => ({
            $or: [
                { title: { $regex: word, $options: "i" } },
                { tags: { $regex: word, $options: "i" } }
            ]
        }));

        const doubts = await Doubt.find({
            $or: conditions
        }).sort({ createdAt: -1 }).limit(5);

        res.json({
            message: "Similar doubts found",
            similarDoubts: doubts
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Fetch all doubts
router.get("/", authMiddleware, async (req, res) => {
    try {
        const doubts = await Doubt.find()
            .sort({ createdAt: -1 });

        res.json(doubts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Create a new doubt with duplicate blocking
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, description, tags } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const normalizedNewTitle = normalizeTitle(title);

        if (!normalizedNewTitle) {
            return res.status(400).json({
                message: "Please enter a valid doubt title"
            });
        }

        const allDoubts = await Doubt.find({}, "title");

        const existingDoubt = allDoubts.find(
            doubt =>
                normalizeTitle(doubt.title) === normalizedNewTitle
        );

        if (existingDoubt) {
            return res.status(409).json({
                message: "This doubt has already been posted!",
                existingDoubt
            });
        }

        const doubt = new Doubt({
            title: title.trim(),
            description: description.trim(),
            tags: tags || [],
            postedBy: req.user.id
        });

        await doubt.save();

        res.status(201).json({
            message: "Doubt created successfully!",
            doubt
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Add an answer
router.post("/:doubtId/answers", authMiddleware, async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Answer text is required"
            });
        }

        const doubt = await Doubt.findById(req.params.doubtId);

        if (!doubt) {
            return res.status(404).json({
                message: "Doubt not found"
            });
        }

        doubt.answers.push({
            text: text.trim(),
            answeredBy: req.user.id
        });

        await doubt.save();

        res.json({
            message: "Answer added successfully!",
            doubt
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Upvote an answer
router.post("/:doubtId/answers/:answerId/upvote", authMiddleware, async (req, res) => {
    try {
        const doubt = await Doubt.findById(req.params.doubtId);

        if (!doubt) {
            return res.status(404).json({
                message: "Doubt not found"
            });
        }

        const answer = doubt.answers.id(req.params.answerId);

        if (!answer) {
            return res.status(404).json({
                message: "Answer not found"
            });
        }

        const alreadyUpvoted = answer.upvotedBy.some(
            userId => userId.toString() === req.user.id
        );

        if (alreadyUpvoted) {
            return res.status(400).json({
                message: "You have already upvoted this answer!"
            });
        }

        answer.upvotes += 1;
        answer.upvotedBy.push(req.user.id);

        await doubt.save();

        res.json({
            message: "Upvote successful!",
            doubt
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Accept an answer (only doubt owner)
router.post("/:doubtId/answers/:answerId/accept", authMiddleware, async (req, res) => {
    try {
        const doubt = await Doubt.findById(req.params.doubtId);

        if (!doubt) {
            return res.status(404).json({
                message: "Doubt not found"
            });
        }

        if (
            !doubt.postedBy ||
            doubt.postedBy.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "Only the doubt owner can accept an answer"
            });
        }

        const answer = doubt.answers.id(req.params.answerId);

        if (!answer) {
            return res.status(404).json({
                message: "Answer not found"
            });
        }

        doubt.answers.forEach(item => {
            item.accepted = false;
        });

        answer.accepted = true;

        await doubt.save();

        res.json({
            message: "Answer accepted successfully!",
            doubt
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// EDIT DOUBT
router.put("/:doubtId", authMiddleware, async (req, res) => {
    try {
        const { title, description, tags } = req.body;

        const doubt = await Doubt.findById(req.params.doubtId);

        if (!doubt) {
            return res.status(404).json({
                message: "Doubt not found"
            });
        }

        if (doubt.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can edit only your own doubt"
            });
        }

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        doubt.title = title;
        doubt.description = description;
        doubt.tags = tags || [];

        await doubt.save();

        res.json({
            message: "Doubt updated successfully",
            doubt
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating doubt",
            error: error.message
        });
    }
});


// DELETE DOUBT
router.delete("/:doubtId", authMiddleware, async (req, res) => {
    try {
        const doubt = await Doubt.findById(req.params.doubtId);

        if (!doubt) {
            return res.status(404).json({
                message: "Doubt not found"
            });
        }

        if (doubt.postedBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own doubt"
            });
        }

        await Doubt.findByIdAndDelete(req.params.doubtId);

        res.json({
            message: "Doubt deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting doubt",
            error: error.message
        });
    }
});
module.exports = router;
