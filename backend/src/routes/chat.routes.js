import express from 'express';
import Conversation from '../models/Conversation.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { chatWithAI, summarizeContent } from '../services/groqService.js';

const router = express.Router();

// @route   GET /api/chat/conversations
// @desc    Get all conversations for user
// @access  Private
router.get('/conversations', protect, async (req, res) => {
    try {
        const conversations = await Conversation.find({ user: req.user._id })
            .sort({ updatedAt: -1 })
            .select('title summary tags createdAt updatedAt messages');

        // Add message count to each conversation
        const conversationsWithCount = conversations.map(conv => ({
            ...conv.toObject(),
            messageCount: conv.messages.length
        }));

        res.json({
            success: true,
            data: conversationsWithCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   GET /api/chat/conversations/:id
// @desc    Get single conversation
// @access  Private
router.get('/conversations/:id', protect, async (req, res) => {
    try {
        const conversation = await Conversation.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found'
            });
        }

        res.json({
            success: true,
            data: conversation
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/chat/conversations
// @desc    Create new conversation
// @access  Private
router.post('/conversations', protect, async (req, res) => {
    try {
        const conversation = await Conversation.create({
            user: req.user._id,
            title: 'New Conversation',
            messages: []
        });

        // Update user stats
        await User.findByIdAndUpdate(req.user._id, {
            $inc: { 'stats.totalConversations': 1 }
        });

        res.status(201).json({
            success: true,
            data: conversation
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/chat/conversations/:id/message
// @desc    Send message and get AI response
// @access  Private
router.post('/conversations/:id/message', protect, async (req, res) => {
    try {
        const { content } = req.body;

        let conversation = await Conversation.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found'
            });
        }

        // Add user message
        conversation.messages.push({
            role: 'user',
            content
        });

        // Get AI response
        const aiResponse = await chatWithAI(conversation.messages);

        if (aiResponse.success) {
            // Add AI message
            conversation.messages.push({
                role: 'assistant',
                content: aiResponse.content
            });
        } else {
            conversation.messages.push({
                role: 'assistant',
                content: 'I apologize, but I encountered an error. Please try again.'
            });
        }

        await conversation.save();

        res.json({
            success: true,
            data: {
                conversation,
                latestMessage: conversation.messages[conversation.messages.length - 1]
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/chat/conversations/:id
// @desc    Delete conversation
// @access  Private
router.delete('/conversations/:id', protect, async (req, res) => {
    try {
        const conversation = await Conversation.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!conversation) {
            return res.status(404).json({
                success: false,
                message: 'Conversation not found'
            });
        }

        // Update user stats
        await User.findByIdAndUpdate(req.user._id, {
            $inc: { 'stats.totalConversations': -1 }
        });

        res.json({
            success: true,
            message: 'Conversation deleted'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/chat/quick
// @desc    Quick chat without saving conversation
// @access  Private
router.post('/quick', protect, async (req, res) => {
    try {
        const { message } = req.body;

        const aiResponse = await chatWithAI([{ role: 'user', content: message }]);

        res.json({
            success: aiResponse.success,
            data: {
                response: aiResponse.content || 'Error generating response'
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
