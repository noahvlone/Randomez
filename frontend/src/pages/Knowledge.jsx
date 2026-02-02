import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    BookOpen,
    Star,
    Trash2,
    Edit2,
    X,
    Eye
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useAppStore } from '../store/appStore';
import { Button, EmptyState, PageLoader, Badge, Input, TextArea, Select } from '../components/UI';
import Modal from '../components/UI/Modal';
import toast from 'react-hot-toast';

const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'general', label: 'General' },
    { value: 'science', label: 'Science' },
    { value: 'technology', label: 'Technology' },
    { value: 'history', label: 'History' },
    { value: 'language', label: 'Language' },
    { value: 'math', label: 'Math' },
    { value: 'programming', label: 'Programming' },
    { value: 'other', label: 'Other' }
];

// Helper function to strip markdown syntax from text
const stripMarkdown = (text) => {
    if (!text) return '';
    return text
        // Remove headers
        .replace(/^#+\s*/gm, '')
        // Remove bold/italic
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/__([^_]+)__/g, '$1')
        .replace(/_([^_]+)_/g, '$1')
        // Remove inline code
        .replace(/`([^`]+)`/g, '$1')
        // Remove links
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        // Remove images
        .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
        // Clean up extra whitespace
        .replace(/\s+/g, ' ')
        .trim();
};

// Create a clean title from content
const getCleanTitle = (title, content) => {
    let cleanTitle = stripMarkdown(title);

    // If title is very short or empty, try to get first meaningful line from content
    if (cleanTitle.length < 5 && content) {
        const firstLine = content.split('\n').find(line => line.trim().length > 0);
        if (firstLine) {
            cleanTitle = stripMarkdown(firstLine);
        }
    }

    // Truncate if too long
    if (cleanTitle.length > 60) {
        cleanTitle = cleanTitle.substring(0, 60) + '...';
    }

    return cleanTitle || 'Untitled';
};

export default function Knowledge() {
    const {
        knowledge,
        fetchKnowledge,
        createKnowledge,
        updateKnowledge,
        deleteKnowledge,
        toggleFavorite,
        isLoadingKnowledge
    } = useAppStore();

    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [showFavorites, setShowFavorites] = useState(false);

    // Modal states
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [editingItem, setEditingItem] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        category: 'general'
    });

    useEffect(() => {
        fetchKnowledge({
            category: categoryFilter !== 'all' ? categoryFilter : undefined,
            favorite: showFavorites ? 'true' : undefined,
            search: search || undefined
        });
    }, [categoryFilter, showFavorites]);

    const handleSearch = () => {
        fetchKnowledge({ search });
    };

    const openCreateModal = () => {
        setEditingItem(null);
        setFormData({ title: '', content: '', category: 'general' });
        setIsEditModalOpen(true);
    };

    const openEditModal = (item, e) => {
        e?.stopPropagation();
        setEditingItem(item);
        setFormData({
            title: item.title,
            content: item.content,
            category: item.category
        });
        setIsEditModalOpen(true);
    };

    const openViewModal = (item) => {
        setSelectedItem(item);
        setIsViewModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editingItem) {
            const result = await updateKnowledge(editingItem._id, formData);
            if (result) toast.success('Knowledge updated');
        } else {
            const result = await createKnowledge(formData);
            if (result) toast.success('Knowledge created');
        }

        setIsEditModalOpen(false);
    };

    const handleDelete = async (id, e) => {
        e?.stopPropagation();
        if (confirm('Delete this knowledge item?')) {
            const success = await deleteKnowledge(id);
            if (success) {
                toast.success('Knowledge deleted');
                setIsViewModalOpen(false);
            }
        }
    };

    const handleToggleFavorite = async (id, e) => {
        e?.stopPropagation();
        await toggleFavorite(id);
    };

    const filteredKnowledge = knowledge.filter(item => {
        if (search) {
            const searchLower = search.toLowerCase();
            return item.title.toLowerCase().includes(searchLower) ||
                item.content.toLowerCase().includes(searchLower);
        }
        return true;
    });

    if (isLoadingKnowledge) {
        return <PageLoader />;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Knowledge Base</h1>
                    <p className="text-dark-400 mt-1">Your personal library of saved information</p>
                </div>
                <Button onClick={openCreateModal}>
                    <Plus size={20} />
                    Add Knowledge
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        placeholder="Search knowledge..."
                        className="input-primary pl-12"
                    />
                </div>

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="input-primary w-full sm:w-48"
                >
                    {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                </select>

                <button
                    onClick={() => setShowFavorites(!showFavorites)}
                    className={`btn-secondary flex items-center gap-2 ${showFavorites ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400' : ''}`}
                >
                    <Star size={18} className={showFavorites ? 'fill-current' : ''} />
                    Favorites
                </button>
            </div>

            {/* Knowledge Grid */}
            {filteredKnowledge.length > 0 ? (
                <motion.div
                    layout
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                    <AnimatePresence>
                        {filteredKnowledge.map((item) => (
                            <motion.div
                                key={item._id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="card-hover group cursor-pointer"
                                onClick={() => openViewModal(item)}
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <Badge variant="primary">{item.category}</Badge>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={(e) => handleToggleFavorite(item._id, e)}
                                            className={`p-1.5 rounded-lg transition-colors ${item.isFavorite
                                                ? 'text-yellow-400 hover:text-yellow-300'
                                                : 'text-dark-500 hover:text-yellow-400'
                                                }`}
                                        >
                                            <Star size={16} className={item.isFavorite ? 'fill-current' : ''} />
                                        </button>
                                        <button
                                            onClick={(e) => openEditModal(item, e)}
                                            className="p-1.5 text-dark-500 hover:text-white rounded-lg transition-colors"
                                            title="Edit"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => handleDelete(item._id, e)}
                                            className="p-1.5 text-dark-500 hover:text-red-400 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                {/* Clean title without markdown */}
                                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                                    {getCleanTitle(item.title, item.content)}
                                </h3>

                                {/* Summary or clean content preview */}
                                <p className="text-dark-400 text-sm mb-3 line-clamp-3">
                                    {item.summary || stripMarkdown(item.content).substring(0, 150)}
                                </p>

                                {item.tags?.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {item.tags.slice(0, 3).map((tag, i) => (
                                            <span key={i} className="text-xs text-dark-400 bg-dark-800 px-2 py-1 rounded">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="mt-4 pt-4 border-t border-dark-800 flex items-center justify-between">
                                    <p className="text-xs text-dark-500">
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </p>
                                    <div className="flex items-center gap-1 text-xs text-primary-400">
                                        <Eye size={14} />
                                        <span>Click to read</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            ) : (
                <EmptyState
                    icon={BookOpen}
                    title="No Knowledge Found"
                    description={search ? "No items match your search" : "Start building your knowledge base by adding your first item"}
                    action={
                        !search && (
                            <Button onClick={openCreateModal}>
                                <Plus size={20} />
                                Add Knowledge
                            </Button>
                        )
                    }
                />
            )}

            {/* View Modal */}
            <Modal
                isOpen={isViewModalOpen}
                onClose={() => setIsViewModalOpen(false)}
                title={selectedItem ? getCleanTitle(selectedItem.title, selectedItem.content) : ''}
                size="lg"
            >
                {selectedItem && (
                    <div className="space-y-4">
                        {/* Category and metadata */}
                        <div className="flex items-center justify-between">
                            <Badge variant="primary">{selectedItem.category}</Badge>
                            <div className="flex gap-2">
                                <button
                                    onClick={(e) => handleToggleFavorite(selectedItem._id, e)}
                                    className={`p-2 rounded-lg transition-colors ${selectedItem.isFavorite
                                        ? 'text-yellow-400 bg-yellow-500/10'
                                        : 'text-dark-400 hover:text-yellow-400'
                                        }`}
                                >
                                    <Star size={18} className={selectedItem.isFavorite ? 'fill-current' : ''} />
                                </button>
                                <button
                                    onClick={(e) => {
                                        setIsViewModalOpen(false);
                                        openEditModal(selectedItem, e);
                                    }}
                                    className="p-2 text-dark-400 hover:text-white hover:bg-dark-700 rounded-lg transition-colors"
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={(e) => handleDelete(selectedItem._id, e)}
                                    className="p-2 text-dark-400 hover:text-red-400 hover:bg-dark-700 rounded-lg transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="prose-dark max-h-[60vh] overflow-y-auto pr-2">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {selectedItem.content}
                            </ReactMarkdown>
                        </div>

                        {/* Tags */}
                        {selectedItem.tags?.length > 0 && (
                            <div className="pt-4 border-t border-dark-700">
                                <div className="flex flex-wrap gap-2">
                                    {selectedItem.tags.map((tag, i) => (
                                        <span key={i} className="text-sm text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full">
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Date */}
                        <div className="pt-4 border-t border-dark-700 text-sm text-dark-500">
                            Created: {new Date(selectedItem.createdAt).toLocaleString()}
                        </div>
                    </div>
                )}
            </Modal>

            {/* Create/Edit Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title={editingItem ? 'Edit Knowledge' : 'Add Knowledge'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-5">
                    <Input
                        label="Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Enter a title..."
                        required
                    />

                    <TextArea
                        label="Content"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Enter your knowledge content... (Markdown supported)"
                        className="min-h-[200px]"
                        required
                    />

                    <Select
                        label="Category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        options={categories.filter(c => c.value !== 'all')}
                    />

                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" onClick={() => setIsEditModalOpen(false)} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                            {editingItem ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
