import express from 'express';
import Knowledge from '../models/Knowledge.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { summarizeContent, extractTags } from '../services/groqService.js';

const router = express.Router();

// @route   GET /api/knowledge
// @desc    Get all knowledge items for user
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const { category, search, favorite } = req.query;

        let query = { user: req.user._id };

        if (category && category !== 'all') {
            query.category = category;
        }

        if (favorite === 'true') {
            query.isFavorite = true;
        }

        if (search) {
            query.$text = { $search: search };
        }

        const knowledge = await Knowledge.find(query)
            .sort({ updatedAt: -1 });

        res.json({
            success: true,
            count: knowledge.length,
            data: knowledge
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   GET /api/knowledge/:id
// @desc    Get single knowledge item
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const knowledge = await Knowledge.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!knowledge) {
            return res.status(404).json({
                success: false,
                message: 'Knowledge not found'
            });
        }

        res.json({
            success: true,
            data: knowledge
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/knowledge
// @desc    Create new knowledge item
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { title, content, category, source, conversationId } = req.body;

        // Auto-generate summary and tags
        const [summaryResult, tagsResult] = await Promise.all([
            summarizeContent(content),
            extractTags(content)
        ]);

        const knowledge = await Knowledge.create({
            user: req.user._id,
            title,
            content,
            category: category || 'general',
            source: source || 'manual',
            conversationId,
            summary: summaryResult.success ? summaryResult.summary : '',
            tags: tagsResult.success ? tagsResult.tags : []
        });

        // Update user stats
        await User.findByIdAndUpdate(req.user._id, {
            $inc: { 'stats.totalKnowledge': 1 }
        });

        res.status(201).json({
            success: true,
            data: knowledge
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PUT /api/knowledge/:id
// @desc    Update knowledge item
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const { title, content, category, tags, isFavorite } = req.body;

        let updateData = { title, content, category, tags, isFavorite };

        // Regenerate summary if content changed
        if (content) {
            const summaryResult = await summarizeContent(content);
            if (summaryResult.success) {
                updateData.summary = summaryResult.summary;
            }
        }

        const knowledge = await Knowledge.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            updateData,
            { new: true, runValidators: true }
        );

        if (!knowledge) {
            return res.status(404).json({
                success: false,
                message: 'Knowledge not found'
            });
        }

        res.json({
            success: true,
            data: knowledge
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/knowledge/:id
// @desc    Delete knowledge item
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const knowledge = await Knowledge.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!knowledge) {
            return res.status(404).json({
                success: false,
                message: 'Knowledge not found'
            });
        }

        // Update user stats
        await User.findByIdAndUpdate(req.user._id, {
            $inc: { 'stats.totalKnowledge': -1 }
        });

        res.json({
            success: true,
            message: 'Knowledge deleted'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PATCH /api/knowledge/:id/favorite
// @desc    Toggle favorite status
// @access  Private
router.patch('/:id/favorite', protect, async (req, res) => {
    try {
        const knowledge = await Knowledge.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!knowledge) {
            return res.status(404).json({
                success: false,
                message: 'Knowledge not found'
            });
        }

        knowledge.isFavorite = !knowledge.isFavorite;
        await knowledge.save();

        res.json({
            success: true,
            data: knowledge
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
