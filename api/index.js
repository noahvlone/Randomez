import express from 'express';
import cors from 'cors';
import connectDB from '../backend/src/config/db.js';

// Route imports
import authRoutes from '../backend/src/routes/auth.routes.js';
import chatRoutes from '../backend/src/routes/chat.routes.js';
import knowledgeRoutes from '../backend/src/routes/knowledge.routes.js';
import flashcardRoutes from '../backend/src/routes/flashcard.routes.js';

const app = express();

// Middleware
app.use(cors({
    origin: true, // Allow all origins in production (Vercel handles this)
    credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Health check route
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'AI Knowledge Hub API is running',
        timestamp: new Date().toISOString()
    });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/knowledge', knowledgeRoutes);
app.use('/api/flashcards', flashcardRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Connect to DB on cold start
let isConnected = false;

export default async function handler(req, res) {
    if (!isConnected) {
        await connectDB();
        isConnected = true;
    }

    return app(req, res);
}
