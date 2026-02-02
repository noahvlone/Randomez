import mongoose from 'mongoose';

const knowledgeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: 200
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    summary: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        enum: ['general', 'science', 'technology', 'history', 'language', 'math', 'programming', 'other'],
        default: 'general'
    },
    tags: [{
        type: String,
        trim: true
    }],
    source: {
        type: String,
        enum: ['manual', 'chat', 'import'],
        default: 'manual'
    },
    conversationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Conversation'
    },
    isFavorite: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Text index for search
knowledgeSchema.index({ title: 'text', content: 'text', tags: 'text' });

export default mongoose.model('Knowledge', knowledgeSchema);
