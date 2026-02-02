import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ['user', 'assistant'],
        required: true
    },
    content: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const conversationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        default: 'New Conversation'
    },
    messages: [messageSchema],
    summary: {
        type: String,
        default: ''
    },
    tags: [{
        type: String
    }],
    isArchived: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Auto-generate title from first message
conversationSchema.pre('save', function (next) {
    if (this.messages.length > 0 && this.title === 'New Conversation') {
        const firstUserMessage = this.messages.find(m => m.role === 'user');
        if (firstUserMessage) {
            this.title = firstUserMessage.content.slice(0, 50) + (firstUserMessage.content.length > 50 ? '...' : '');
        }
    }
    next();
});

export default mongoose.model('Conversation', conversationSchema);
