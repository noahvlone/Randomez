import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    MessageCircle,
    BookOpen,
    Layers,
    TrendingUp,
    ArrowRight,
    Sparkles,
    Clock
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAppStore } from '../store/appStore';
import { Card, Badge, PageLoader } from '../components/UI';

// Helper function to strip markdown syntax from text
const stripMarkdown = (text) => {
    if (!text) return '';
    return text
        .replace(/^#+\s*/gm, '') // Remove headers
        .replace(/\*\*([^*]+)\*\*/g, '$1') // Bold
        .replace(/\*([^*]+)\*/g, '$1') // Italic
        .replace(/__([^_]+)__/g, '$1') // Bold
        .replace(/_([^_]+)_/g, '$1') // Italic
        .replace(/`([^`]+)`/g, '$1') // Inline code
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Links
        .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1') // Images
        .replace(/\s+/g, ' ') // Clean whitespace
        .trim();
};

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
    const { user } = useAuthStore();
    const {
        conversations,
        knowledge,
        flashcards,
        fetchConversations,
        fetchKnowledge,
        fetchFlashcards,
        isLoadingConversations
    } = useAppStore();

    useEffect(() => {
        fetchConversations();
        fetchKnowledge();
        fetchFlashcards();
    }, []);

    // Calculate total flashcards (cards across all decks)
    const totalCards = flashcards.reduce((sum, deck) => sum + (deck.cards?.length || 0), 0);

    const stats = [
        {
            label: 'Conversations',
            value: conversations.length,
            icon: MessageCircle,
            color: 'from-primary-500 to-purple-500',
            link: '/chat'
        },
        {
            label: 'Knowledge Items',
            value: knowledge.length,
            icon: BookOpen,
            color: 'from-blue-500 to-cyan-500',
            link: '/knowledge'
        },
        {
            label: 'Flashcard Decks',
            value: flashcards.length,
            icon: Layers,
            color: 'from-green-500 to-emerald-500',
            link: '/flashcards'
        },
        {
            label: 'Total Flashcards',
            value: totalCards,
            icon: TrendingUp,
            color: 'from-orange-500 to-yellow-500',
            suffix: ' cards'
        }
    ];

    const quickActions = [
        { label: 'Start Chat', icon: MessageCircle, link: '/chat', description: 'Ask AI anything' },
        { label: 'Add Knowledge', icon: BookOpen, link: '/knowledge', description: 'Save new info' },
        { label: 'Study Cards', icon: Layers, link: '/flashcards', description: 'Review flashcards' }
    ];

    if (isLoadingConversations) {
        return <PageLoader />;
    }

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
        >
            {/* Header */}
            <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">
                        Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Learner'}</span>
                    </h1>
                    <p className="text-dark-400 mt-1">Ready to expand your knowledge today?</p>
                </div>
                <div className="flex items-center gap-2 text-dark-400">
                    <Clock size={18} />
                    <span className="text-sm">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </span>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <Link key={stat.label} to={stat.link || '#'} className="block">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="card-hover"
                        >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                            <p className="text-3xl font-bold">{stat.value}{stat.suffix}</p>
                            <p className="text-dark-400 text-sm mt-1">{stat.label}</p>
                        </motion.div>
                    </Link>
                ))}
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={item}>
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                    {quickActions.map((action) => (
                        <Link key={action.label} to={action.link}>
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="card-hover group flex items-center gap-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                                    <action.icon className="w-6 h-6 text-primary-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">{action.label}</p>
                                    <p className="text-sm text-dark-400">{action.description}</p>
                                </div>
                                <ArrowRight className="w-5 h-5 text-dark-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </motion.div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Conversations */}
                <motion.div variants={item}>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold">Recent Conversations</h2>
                        <Link to="/chat" className="text-primary-400 hover:text-primary-300 text-sm font-medium">
                            View all
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {conversations.slice(0, 3).map((conv) => (
                            <Link key={conv._id} to={`/chat?id=${conv._id}`}>
                                <motion.div
                                    whileHover={{ scale: 1.01 }}
                                    className="card-hover"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                                            <MessageCircle className="w-5 h-5 text-primary-400" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium truncate">{conv.title}</p>
                                            <p className="text-sm text-dark-400">
                                                {conv.messageCount || conv.messages?.length || 0} messages
                                            </p>
                                        </div>
                                        <Badge variant="default">
                                            {new Date(conv.updatedAt).toLocaleDateString()}
                                        </Badge>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                        {conversations.length === 0 && (
                            <div className="card text-center py-8">
                                <Sparkles className="w-8 h-8 text-dark-500 mx-auto mb-3" />
                                <p className="text-dark-400">No conversations yet</p>
                                <Link to="/chat" className="text-primary-400 hover:text-primary-300 text-sm mt-2 inline-block">
                                    Start your first chat
                                </Link>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Recent Knowledge */}
                <motion.div variants={item}>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold">Recent Knowledge</h2>
                        <Link to="/knowledge" className="text-primary-400 hover:text-primary-300 text-sm font-medium">
                            View all
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {knowledge.slice(0, 3).map((item) => (
                            <motion.div
                                key={item._id}
                                whileHover={{ scale: 1.01 }}
                                className="card-hover"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                        <BookOpen className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate">{stripMarkdown(item.title)}</p>
                                        <p className="text-sm text-dark-400 line-clamp-1">{stripMarkdown(item.summary || item.content)}</p>
                                    </div>
                                </div>
                                {item.tags?.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {item.tags.slice(0, 3).map((tag, i) => (
                                            <Badge key={i} variant="primary">{tag}</Badge>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        ))}
                        {knowledge.length === 0 && (
                            <div className="card text-center py-8">
                                <BookOpen className="w-8 h-8 text-dark-500 mx-auto mb-3" />
                                <p className="text-dark-400">No knowledge saved yet</p>
                                <Link to="/knowledge" className="text-primary-400 hover:text-primary-300 text-sm mt-2 inline-block">
                                    Add your first item
                                </Link>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
