import express from 'express';
import Flashcard from '../models/Flashcard.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { generateFlashcards } from '../services/groqService.js';

const router = express.Router();

// @route   GET /api/flashcards
// @desc    Get all flashcard decks for user
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const { category } = req.query;

        let query = { user: req.user._id };
        if (category && category !== 'all') {
            query.category = category;
        }

        const flashcards = await Flashcard.find(query)
            .sort({ updatedAt: -1 });

        res.json({
            success: true,
            count: flashcards.length,
            data: flashcards
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   GET /api/flashcards/:id
// @desc    Get single flashcard deck
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const flashcard = await Flashcard.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!flashcard) {
            return res.status(404).json({
                success: false,
                message: 'Flashcard deck not found'
            });
        }

        res.json({
            success: true,
            data: flashcard
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/flashcards
// @desc    Create new flashcard deck
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { title, description, category, cards } = req.body;

        const flashcard = await Flashcard.create({
            user: req.user._id,
            title,
            description,
            category: category || 'general',
            cards: cards || [],
            source: 'manual'
        });

        // Update user stats
        await User.findByIdAndUpdate(req.user._id, {
            $inc: { 'stats.totalFlashcards': 1 }
        });

        res.status(201).json({
            success: true,
            data: flashcard
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/flashcards/generate
// @desc    Generate flashcards from content using AI
// @access  Private
router.post('/generate', protect, async (req, res) => {
    try {
        const { title, content, category, count = 5, knowledgeId } = req.body;

        // Generate flashcards using AI
        const result = await generateFlashcards(content, count);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: result.error || 'Failed to generate flashcards'
            });
        }

        const flashcard = await Flashcard.create({
            user: req.user._id,
            title,
            description: `AI-generated flashcards from content`,
            category: category || 'general',
            cards: result.flashcards,
            source: 'ai-generated',
            knowledgeId
        });

        // Update user stats
        await User.findByIdAndUpdate(req.user._id, {
            $inc: { 'stats.totalFlashcards': 1 }
        });

        res.status(201).json({
            success: true,
            data: flashcard
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PUT /api/flashcards/:id
// @desc    Update flashcard deck
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const { title, description, category, cards } = req.body;

        const flashcard = await Flashcard.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            { title, description, category, cards },
            { new: true, runValidators: true }
        );

        if (!flashcard) {
            return res.status(404).json({
                success: false,
                message: 'Flashcard deck not found'
            });
        }

        // Recalculate mastery
        flashcard.calculateMastery();
        await flashcard.save();

        res.json({
            success: true,
            data: flashcard
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PATCH /api/flashcards/:id/cards/:cardIndex/review
// @desc    Update card mastery after review
// @access  Private
router.patch('/:id/cards/:cardIndex/review', protect, async (req, res) => {
    try {
        const { correct } = req.body;
        const { id, cardIndex } = req.params;

        const flashcard = await Flashcard.findOne({
            _id: id,
            user: req.user._id
        });

        if (!flashcard) {
            return res.status(404).json({
                success: false,
                message: 'Flashcard deck not found'
            });
        }

        const index = parseInt(cardIndex);
        if (index < 0 || index >= flashcard.cards.length) {
            return res.status(400).json({
                success: false,
                message: 'Invalid card index'
            });
        }

        // Update card mastery
        const card = flashcard.cards[index];
        card.reviewCount += 1;
        card.lastReviewed = new Date();

        if (correct) {
            card.mastery = Math.min(100, card.mastery + 20);
        } else {
            card.mastery = Math.max(0, card.mastery - 10);
        }

        flashcard.calculateMastery();
        await flashcard.save();

        res.json({
            success: true,
            data: flashcard
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/flashcards/:id
// @desc    Delete flashcard deck
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const flashcard = await Flashcard.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!flashcard) {
            return res.status(404).json({
                success: false,
                message: 'Flashcard deck not found'
            });
        }

        // Update user stats
        await User.findByIdAndUpdate(req.user._id, {
            $inc: { 'stats.totalFlashcards': -1 }
        });

        res.json({
            success: true,
            message: 'Flashcard deck deleted'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
