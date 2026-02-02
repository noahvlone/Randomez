import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema({
    front: {
        type: String,
        required: true
    },
    back: {
        type: String,
        required: true
    },
    mastery: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },
    lastReviewed: {
        type: Date
    },
    reviewCount: {
        type: Number,
        default: 0
    }
});

const flashcardSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Deck title is required'],
        trim: true
    },
    description: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        enum: ['general', 'science', 'technology', 'history', 'language', 'math', 'programming', 'other'],
        default: 'general'
    },
    cards: [cardSchema],
    totalMastery: {
        type: Number,
        default: 0
    },
    source: {
        type: String,
        enum: ['manual', 'ai-generated'],
        default: 'manual'
    },
    knowledgeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Knowledge'
    }
}, {
    timestamps: true
});

// Calculate total mastery
flashcardSchema.methods.calculateMastery = function () {
    if (this.cards.length === 0) return 0;
    const total = this.cards.reduce((sum, card) => sum + card.mastery, 0);
    this.totalMastery = Math.round(total / this.cards.length);
    return this.totalMastery;
};

export default mongoose.model('Flashcard', flashcardSchema);
