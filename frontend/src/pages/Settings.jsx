import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Save, Shield, RefreshCw } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAppStore } from '../store/appStore';
import { authAPI } from '../services/api';
import { Button, Input, PageLoader } from '../components/UI';
import toast from 'react-hot-toast';

export default function Settings() {
    const { user, updateUser } = useAuthStore();
    const { conversations, knowledge, flashcards, fetchConversations, fetchKnowledge, fetchFlashcards } = useAppStore();
    const [isLoading, setIsLoading] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        avatar: user?.avatar || ''
    });

    // Fetch real-time stats on mount
    useEffect(() => {
        refreshStats();
    }, []);

    const refreshStats = async () => {
        setIsRefreshing(true);
        await Promise.all([
            fetchConversations(),
            fetchKnowledge(),
            fetchFlashcards()
        ]);
        setIsRefreshing(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await authAPI.updateProfile({
                name: formData.name,
                avatar: formData.avatar
            });

            updateUser(response.data.data);
            toast.success('Profile updated successfully');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        }

        setIsLoading(false);
    };

    // Calculate total flashcards (cards across all decks)
    const totalCards = flashcards.reduce((sum, deck) => sum + (deck.cards?.length || 0), 0);

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-dark-400 mt-1">Manage your account preferences</p>
            </div>

            {/* Profile Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card"
            >
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary-400" />
                    Profile Information
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Avatar Preview */}
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                            {formData.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div>
                            <p className="font-medium">{formData.name || 'User'}</p>
                            <p className="text-dark-400 text-sm">{formData.email}</p>
                        </div>
                    </div>

                    <Input
                        label="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                    />

                    <Input
                        label="Email"
                        type="email"
                        value={formData.email}
                        disabled
                        className="opacity-50 cursor-not-allowed"
                    />

                    <Input
                        label="Avatar URL (optional)"
                        value={formData.avatar}
                        onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                        placeholder="https://example.com/avatar.jpg"
                    />

                    <Button type="submit" loading={isLoading} className="w-full">
                        <Save size={20} />
                        Save Changes
                    </Button>
                </form>
            </motion.div>

            {/* Stats Card - Real-time */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card"
            >
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary-400" />
                        Account Statistics
                    </h2>
                    <button
                        onClick={refreshStats}
                        disabled={isRefreshing}
                        className="p-2 text-dark-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors disabled:opacity-50"
                        title="Refresh stats"
                    >
                        <RefreshCw size={18} className={isRefreshing ? 'animate-spin' : ''} />
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-dark-800 rounded-xl p-4">
                        <p className="text-2xl font-bold gradient-text">{conversations.length}</p>
                        <p className="text-dark-400 text-sm">Total Conversations</p>
                    </div>
                    <div className="bg-dark-800 rounded-xl p-4">
                        <p className="text-2xl font-bold gradient-text">{knowledge.length}</p>
                        <p className="text-dark-400 text-sm">Knowledge Items</p>
                    </div>
                    <div className="bg-dark-800 rounded-xl p-4">
                        <p className="text-2xl font-bold gradient-text">{flashcards.length}</p>
                        <p className="text-dark-400 text-sm">Flashcard Decks</p>
                    </div>
                    <div className="bg-dark-800 rounded-xl p-4">
                        <p className="text-2xl font-bold gradient-text">{totalCards}</p>
                        <p className="text-dark-400 text-sm">Total Flashcards</p>
                    </div>
                </div>

                <p className="text-xs text-dark-500 mt-4 text-center">
                    Stats are fetched in real-time from your data
                </p>
            </motion.div>

            {/* Account Info */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card"
            >
                <h2 className="text-xl font-semibold mb-4">Account Details</h2>
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-dark-800">
                        <span className="text-dark-400">Member since</span>
                        <span>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-dark-800">
                        <span className="text-dark-400">Last active</span>
                        <span>{user?.lastActive ? new Date(user.lastActive).toLocaleDateString() : 'Now'}</span>
                    </div>
                    <div className="flex justify-between py-2">
                        <span className="text-dark-400">Account ID</span>
                        <span className="font-mono text-xs text-dark-500">{user?._id?.slice(-8) || 'N/A'}</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
