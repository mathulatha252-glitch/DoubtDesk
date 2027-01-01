const express = require("express");
const router = express.Router();

const Doubt = require("../models/Doubt");
const authMiddleware = require("./middleware/auth");
const getEmbedding = require("../config/embedding");
const ai = require("../config/gemini");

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

// Calculate cosine similarity
const cosineSimilarity = (a, b) => {
    if (!a || !b || a.length !== b.length) return 0;

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
        dotProduct += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }

    if (normA === 0 || normB === 0) return 0;

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

// Generate AI tags and suggested answer
const generateAIHelp = async (title, description) => {
    try {
        const prompt = `
You are an educational assistant for a student doubt forum.

Read this student doubt:

Title: ${title}
Description: ${description}

Return ONLY valid JSON in this exact format:
{
  "tags": ["tag1", "tag2", "tag3"],
  "suggestedAnswer": "A short, clear and helpful answer."
}

Rules:
- Generate exactly 3 relevant tags.
- Tags must be short.
- Give a beginner-friendly suggested answer.
- Do not invent facts.
- If the question is unclear, ask for clarification in the suggested answer.
- Do not include Markdown or text outside the JSON.
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });

        const result = JSON.parse(response.text);

        return {
            tags: Array.isArray(result.tags)
                ? result.tags.slice(0, 3).map(tag => String(tag))
                : [],
            suggestedAnswer: result.suggestedAnswer || ""
        };

    } catch (error) {
        console.error("AI Suggestion Error:", error.message);

        return {
            tags: [],
            suggestedAnswer: ""
        };
    }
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

// GET - AI Similar Doubts
router.get("/similar", authMiddleware, async (req, res) => {
    try {
        const { title, description } = req.query;

        if (!title && !description) {
            return res.status(400).json({
                message: "Please enter a doubt title or description"
            });
        }

        const searchText = `${title || ""} ${description || ""}`.trim();

        const newEmbedding = await getEmbedding(
            searchText,
            "RETRIEVAL_QUERY"
        );

        const doubts = await Doubt.find({
            embedding: { $exists: true, $ne: [] }
        });

        const similarDoubts = doubts
            .map(doubt => ({
                doubt,
                similarity: cosineSimilarity(
                    newEmbedding,
                    doubt.embedding
                )
            }))
            .filter(item => item.similarity >= 0.65)
            .sort((a, b) => b.similarity - a.similarity)
            .slice(0, 3)
            .map(item => ({
                ...item.doubt.toObject(),
                similarity: Math.round(item.similarity * 100)
            }));

        res.json({
            message: "AI similar doubts found",
            similarDoubts
        });

    } catch (error) {
        console.error("Similar Doubts Error:", error);

        res.status(500).json({
            message: "Error finding similar doubts",
            error: error.message
        });
    }
});

// POST - Generate missing AI content for existing doubts
router.post("/generate-missing-ai", authMiddleware, async (req, res) => {
    try {
        const doubts = await Doubt.find({
            $or: [
                { aiSuggestedAnswer: "" },
                { aiSuggestedAnswer: { $exists: false } },
                { aiGeneratedTags: { $exists: false } },
                { aiGeneratedTags: { $size: 0 } }
            ]
        });

        let updatedCount = 0;

        for (const doubt of doubts) {
            const aiHelp = await generateAIHelp(
                doubt.title,
                doubt.description
            );

            if (!doubt.aiSuggestedAnswer && aiHelp.suggestedAnswer) {
                doubt.aiSuggestedAnswer = aiHelp.suggestedAnswer;
            }

            if (
                (!doubt.aiGeneratedTags ||
                    doubt.aiGeneratedTags.length === 0) &&
                aiHelp.tags.length > 0
            ) {
                doubt.aiGeneratedTags = aiHelp.tags;
            }

            if (aiHelp.tags.length > 0) {
                doubt.tags = [
                    ...new Set([
                        ...(doubt.tags || []),
                        ...aiHelp.tags
                    ])
                ];
            }

            await doubt.save();
            updatedCount++;
        }

        res.json({
            message: "AI content generation completed",
            updatedCount
        });

    } catch (error) {
        console.error("Generate Missing AI Error:", error);

        res.status(500).json({
            message: error.message
        });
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

// POST - Create a new doubt with AI embedding, tags and answer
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

        const embedding = await getEmbedding(
            `${title.trim()} ${description.trim()}`,
            "RETRIEVAL_DOCUMENT"
        );

        const aiHelp = await generateAIHelp(
            title.trim(),
            description.trim()
        );

        const userTags = Array.isArray(tags) ? tags : [];

        const finalTags = [
            ...new Set([
                ...userTags,
                ...aiHelp.tags
            ])
        ];

        const doubt = new Doubt({
            title: title.trim(),
            description: description.trim(),
            tags: finalTags,
            postedBy: req.user.id,
            embedding,
            aiGeneratedTags: aiHelp.tags,
            aiSuggestedAnswer: aiHelp.suggestedAnswer
        });

        await doubt.save();

        res.status(201).json({
            message: "Doubt created successfully!",
            doubt,
            aiSuggestedAnswer: aiHelp.suggestedAnswer,
            aiGeneratedTags: aiHelp.tags
        });

    } catch (error) {
        console.error("Create Doubt Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});

// POST - Generate AI Answer for an individual doubt
router.post("/:doubtId/generate-ai-answer", authMiddleware, async (req, res) => {
    try {
        const doubt = await Doubt.findById(req.params.doubtId);

        if (!doubt) {
            return res.status(404).json({
                message: "Doubt not found"
            });
        }

        const aiHelp = await generateAIHelp(
            doubt.title,
            doubt.description
        );

        if (!aiHelp.suggestedAnswer) {
            return res.status(500).json({
                message: "AI answer generation failed. Please try again."
            });
        }

        doubt.aiSuggestedAnswer = aiHelp.suggestedAnswer;

        await doubt.save();

        res.json({
            message: "AI Answer generated successfully!",
            aiSuggestedAnswer: doubt.aiSuggestedAnswer
        });

    } catch (error) {
        console.error("AI Answer Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});

// POST - Generate AI Tags for an individual doubt
router.post("/:doubtId/generate-ai-tags", authMiddleware, async (req, res) => {
    try {
        const doubt = await Doubt.findById(req.params.doubtId);

        if (!doubt) {
            return res.status(404).json({
                message: "Doubt not found"
            });
        }

        const aiHelp = await generateAIHelp(
            doubt.title,
            doubt.description
        );

        if (!aiHelp.tags || aiHelp.tags.length === 0) {
            return res.status(500).json({
                message: "AI tags generation failed. Please try again."
            });
        }

        doubt.aiGeneratedTags = aiHelp.tags;

        doubt.tags = [
            ...new Set([
                ...(doubt.tags || []),
                ...aiHelp.tags
            ])
        ];

        await doubt.save();

        res.json({
            message: "AI Tags generated successfully!",
            aiGeneratedTags: doubt.aiGeneratedTags
        });

    } catch (error) {
        console.error("AI Tags Error:", error);

        res.status(500).json({
            message: error.message
        });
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

// PUT - Edit an answer (only answer owner)
router.put("/:doubtId/answers/:answerId", authMiddleware, async (req, res) => {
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

        const answer = doubt.answers.id(req.params.answerId);

        if (!answer) {
            return res.status(404).json({
                message: "Answer not found"
            });
        }

        if (answer.answeredBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can edit only your own answer"
            });
        }

        answer.text = text.trim();

        await doubt.save();

        res.json({
            message: "Answer updated successfully!",
            doubt
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE - Delete an answer (only answer owner)
router.delete("/:doubtId/answers/:answerId", authMiddleware, async (req, res) => {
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

        if (answer.answeredBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can delete only your own answer"
            });
        }

        answer.deleteOne();

        await doubt.save();

        res.json({
            message: "Answer deleted successfully!",
            doubt
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Upvote an answer
router.post(
    "/:doubtId/answers/:answerId/upvote",
    authMiddleware,
    async (req, res) => {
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
    }
);

// POST - Accept an answer (only doubt owner)
router.post(
    "/:doubtId/answers/:answerId/accept",
    authMiddleware,
    async (req, res) => {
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
    }
);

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

        if (
            !doubt.postedBy ||
            doubt.postedBy.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "You can edit only your own doubt"
            });
        }

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const embedding = await getEmbedding(
            `${title.trim()} ${description.trim()}`,
            "RETRIEVAL_DOCUMENT"
        );

        const aiHelp = await generateAIHelp(
            title.trim(),
            description.trim()
        );

        doubt.title = title.trim();
        doubt.description = description.trim();
        doubt.tags = [
            ...new Set([
                ...(Array.isArray(tags) ? tags : []),
                ...aiHelp.tags
            ])
        ];
        doubt.embedding = embedding;
        doubt.aiGeneratedTags = aiHelp.tags;
        doubt.aiSuggestedAnswer = aiHelp.suggestedAnswer;

        await doubt.save();

        res.json({
            message: "Doubt updated successfully",
            doubt,
            aiSuggestedAnswer: aiHelp.suggestedAnswer,
            aiGeneratedTags: aiHelp.tags
        });

    } catch (error) {
        console.error("Update Doubt Error:", error);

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

        if (
            !doubt.postedBy ||
            doubt.postedBy.toString() !== req.user.id
        ) {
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