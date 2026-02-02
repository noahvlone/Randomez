import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Layers,
    Sparkles,
    Play,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    Check,
    X,
    Trash2,
    ArrowLeft
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { Button, Card, EmptyState, PageLoader, Badge, TextArea } from '../components/UI';
import Modal from '../components/UI/Modal';
import toast from 'react-hot-toast';

export default function Flashcards() {
    const {
        flashcards,
        currentDeck,
        fetchFlashcards,
        setCurrentDeck,
        generateFlashcards,
        reviewCard,
        deleteFlashcard,
        isLoadingFlashcards
    } = useAppStore();

    const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
    const [isStudyMode, setIsStudyMode] = useState(false);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const [generateForm, setGenerateForm] = useState({
        title: '',
        content: '',
        category: 'general',
        count: 5
    });

    useEffect(() => {
        fetchFlashcards();
    }, []);

    const handleGenerateFlashcards = async (e) => {
        e.preventDefault();
        setIsGenerating(true);

        const result = await generateFlashcards(generateForm);

        if (result) {
            toast.success('Flashcards generated successfully!');
            setIsGenerateModalOpen(false);
            setGenerateForm({ title: '', content: '', category: 'general', count: 5 });
        } else {
            toast.error('Failed to generate flashcards');
        }

        setIsGenerating(false);
    };

    const handleStartStudy = async (deck) => {
        await setCurrentDeck(deck._id);
        setIsStudyMode(true);
        setCurrentCardIndex(0);
        setIsFlipped(false);
    };

    const handleEndStudy = () => {
        setIsStudyMode(false);
        setCurrentDeck(null);
        setCurrentCardIndex(0);
        setIsFlipped(false);
    };

    const handleReview = async (correct) => {
        if (!currentDeck) return;

        await reviewCard(currentDeck._id, currentCardIndex, correct);

        // Move to next card
        if (currentCardIndex < currentDeck.cards.length - 1) {
            setCurrentCardIndex(prev => prev + 1);
            setIsFlipped(false);
        } else {
            toast.success('Deck completed!');
            handleEndStudy();
        }
    };

    const handleDeleteDeck = async (id) => {
        if (confirm('Delete this flashcard deck?')) {
            const success = await deleteFlashcard(id);
            if (success) toast.success('Deck deleted');
        }
    };

    if (isLoadingFlashcards) {
        return <PageLoader />;
    }

    // Study Mode View
    if (isStudyMode && currentDeck) {
        const currentCard = currentDeck.cards[currentCardIndex];
        const progress = ((currentCardIndex + 1) / currentDeck.cards.length) * 100;

        return (
            <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center p-4">
                {/* Header */}
                <div className="w-full max-w-2xl mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <button
                            onClick={handleEndStudy}
                            className="flex items-center gap-2 text-dark-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft size={20} />
                            Exit Study
                        </button>
                        <span className="text-dark-400">
                            {currentCardIndex + 1} / {currentDeck.cards.length}
                        </span>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full h-2 bg-dark-800 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            className="h-full bg-gradient-to-r from-primary-500 to-purple-500"
                        />
                    </div>
                </div>

                {/* Flashcard */}
                <div className="w-full max-w-2xl perspective-1000">
                    <motion.div
                        className="relative w-full aspect-[4/3] cursor-pointer"
                        onClick={() => setIsFlipped(!isFlipped)}
                        style={{ transformStyle: 'preserve-3d' }}
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Front */}
                        <div
                            className="absolute inset-0 card flex items-center justify-center text-center p-8 backface-hidden"
                            style={{ backfaceVisibility: 'hidden' }}
                        >
                            <div>
                                <Badge variant="primary" className="mb-4">Question</Badge>
                                <p className="text-2xl font-medium">{currentCard?.front}</p>
                                <p className="text-dark-500 text-sm mt-6">Click to flip</p>
                            </div>
                        </div>

                        {/* Back */}
                        <div
                            className="absolute inset-0 card flex items-center justify-center text-center p-8"
                            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                        >
                            <div>
                                <Badge variant="success" className="mb-4">Answer</Badge>
                                <p className="text-xl">{currentCard?.back}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-8">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleReview(false)}
                        className="px-8 py-4 bg-red-500/20 text-red-400 font-semibold rounded-xl border border-red-500/30 hover:bg-red-500/30 transition-colors flex items-center gap-2"
                    >
                        <X size={24} />
                        Wrong
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleReview(true)}
                        className="px-8 py-4 bg-green-500/20 text-green-400 font-semibold rounded-xl border border-green-500/30 hover:bg-green-500/30 transition-colors flex items-center gap-2"
                    >
                        <Check size={24} />
                        Correct
                    </motion.button>
                </div>
            </div>
        );
    }

    // Decks View
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Flashcards</h1>
                    <p className="text-dark-400 mt-1">Study with AI-generated flashcards</p>
                </div>
                <Button onClick={() => setIsGenerateModalOpen(true)}>
                    <Sparkles size={20} />
                    Generate with AI
                </Button>
            </div>

            {/* Flashcard Decks */}
            {flashcards.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {flashcards.map((deck) => (
                        <motion.div
                            key={deck._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card-hover group"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                                    <Layers className="w-6 h-6 text-white" />
                                </div>
                                <button
                                    onClick={() => handleDeleteDeck(deck._id)}
                                    className="opacity-0 group-hover:opacity-100 p-2 text-dark-500 hover:text-red-400 transition-all"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <h3 className="font-semibold text-lg mb-1">{deck.title}</h3>
                            <p className="text-dark-400 text-sm mb-4">
                                {deck.cards?.length || 0} cards • {deck.category}
                            </p>

                            {/* Mastery Progress */}
                            <div className="mb-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-dark-400">Mastery</span>
                                    <span className="text-primary-400">{deck.totalMastery || 0}%</span>
                                </div>
                                <div className="w-full h-2 bg-dark-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary-500 to-purple-500 transition-all duration-500"
                                        style={{ width: `${deck.totalMastery || 0}%` }}
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    onClick={() => handleStartStudy(deck)}
                                    className="flex-1"
                                    size="sm"
                                >
                                    <Play size={16} />
                                    Study
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <EmptyState
                    icon={Layers}
                    title="No Flashcard Decks"
                    description="Generate flashcards from any content using AI"
                    action={
                        <Button onClick={() => setIsGenerateModalOpen(true)}>
                            <Sparkles size={20} />
                            Generate Flashcards
                        </Button>
                    }
                />
            )}

            {/* Generate Modal */}
            <Modal
                isOpen={isGenerateModalOpen}
                onClose={() => setIsGenerateModalOpen(false)}
                title="Generate Flashcards with AI"
                size="lg"
            >
                <form onSubmit={handleGenerateFlashcards} className="space-y-5">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-dark-300">Deck Title</label>
                        <input
                            type="text"
                            value={generateForm.title}
                            onChange={(e) => setGenerateForm({ ...generateForm, title: e.target.value })}
                            placeholder="e.g., JavaScript Fundamentals"
                            className="input-primary"
                            required
                        />
                    </div>

                    <TextArea
                        label="Content to Learn"
                        value={generateForm.content}
                        onChange={(e) => setGenerateForm({ ...generateForm, content: e.target.value })}
                        placeholder="Paste the content you want to learn from. The AI will generate flashcards based on this..."
                        className="min-h-[200px]"
                        required
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-dark-300">Category</label>
                            <select
                                value={generateForm.category}
                                onChange={(e) => setGenerateForm({ ...generateForm, category: e.target.value })}
                                className="input-primary"
                            >
                                <option value="general">General</option>
                                <option value="science">Science</option>
                                <option value="technology">Technology</option>
                                <option value="programming">Programming</option>
                                <option value="language">Language</option>
                                <option value="math">Math</option>
                                <option value="history">History</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-dark-300">Number of Cards</label>
                            <input
                                type="number"
                                min="3"
                                max="20"
                                value={generateForm.count}
                                onChange={(e) => setGenerateForm({ ...generateForm, count: parseInt(e.target.value) })}
                                className="input-primary"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => setIsGenerateModalOpen(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button type="submit" loading={isGenerating} className="flex-1">
                            <Sparkles size={20} />
                            Generate
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
