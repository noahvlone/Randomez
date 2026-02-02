import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Plus,
    Trash2,
    MessageCircle,
    Sparkles,
    Copy,
    BookmarkPlus
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import 'katex/dist/katex.min.css';
import { useAppStore } from '../store/appStore';
import { Button, EmptyState, PageLoader, Loader } from '../components/UI';
import toast from 'react-hot-toast';

// Preprocess content to fix common LaTeX issues
const preprocessContent = (content) => {
    if (!content) return '';

    let processed = content;

    // Convert common LaTeX delimiters
    // Replace \[ ... \] with $$ ... $$ for display math
    processed = processed.replace(/\\\[([\s\S]*?)\\\]/g, '\n$$\n$1\n$$\n');

    // Replace \( ... \) with $ ... $ for inline math
    processed = processed.replace(/\\\(([\s\S]*?)\\\)/g, '$$$1$$');

    // Fix standalone [ formula ] patterns that look like math (with LaTeX commands inside)
    processed = processed.replace(/\[\s*((?:[A-Za-z_]+(?:_\{[^}]+\})?|\\[a-z]+|[0-9+\-=^{}])+(?:\s*[,;]\s*(?:[A-Za-z_]+(?:_\{[^}]+\})?|\\[a-z]+|[0-9+\-=^{}])+)*\s*)\s*\]/g, (match, inner) => {
        // Only convert if it looks like math (contains backslash, underscore, or caret)
        if (/[\\\_\^]/.test(inner)) {
            return `$$${inner}$$`;
        }
        return match;
    });

    // Clean up extra newlines
    processed = processed.replace(/\n{3,}/g, '\n\n');

    return processed;
};

export default function Chat() {
    const [searchParams] = useSearchParams();
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const {
        conversations,
        currentConversation,
        fetchConversations,
        setCurrentConversation,
        createConversation,
        sendMessage,
        deleteConversation,
        createKnowledge,
        isLoadingConversations
    } = useAppStore();

    const [input, setInput] = useState('');
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        fetchConversations();
    }, []);

    useEffect(() => {
        const id = searchParams.get('id');
        if (id) {
            setCurrentConversation(id);
        }
    }, [searchParams]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [currentConversation?.messages]);

    const handleNewChat = async () => {
        const newConv = await createConversation();
        if (newConv) {
            toast.success('New conversation started');
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isSending) return;

        if (!currentConversation) {
            const newConv = await createConversation();
            if (!newConv) return;
        }

        setIsSending(true);
        const message = input;
        setInput('');

        await sendMessage(currentConversation?._id || null, message);
        setIsSending(false);
        inputRef.current?.focus();
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this conversation?')) {
            const success = await deleteConversation(id);
            if (success) toast.success('Conversation deleted');
        }
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        toast.success('Copied to clipboard');
    };

    const handleSaveToKnowledge = async (content) => {
        const result = await createKnowledge({
            title: content.slice(0, 50) + '...',
            content,
            source: 'chat',
            conversationId: currentConversation?._id
        });
        if (result) {
            toast.success('Saved to Knowledge Base');
        }
    };

    if (isLoadingConversations) {
        return <PageLoader />;
    }

    return (
        <div className="h-full flex flex-col lg:flex-row gap-4 overflow-hidden">
            {/* Sidebar - Conversation List */}
            <div className="lg:w-80 flex-shrink-0 flex flex-col gap-4 min-h-0">
                <Button onClick={handleNewChat} className="w-full flex-shrink-0">
                    <Plus size={20} />
                    New Chat
                </Button>

                <div className="flex-1 space-y-2 overflow-y-auto pr-2 min-h-0">
                    {conversations.map((conv) => (
                        <motion.div
                            key={conv._id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all
                ${currentConversation?._id === conv._id
                                    ? 'bg-primary-500/20 border border-primary-500/30'
                                    : 'bg-dark-800/50 hover:bg-dark-800'
                                }`}
                            onClick={() => setCurrentConversation(conv._id)}
                        >
                            <MessageCircle className="w-5 h-5 text-dark-400 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{conv.title}</p>
                                <p className="text-xs text-dark-500">
                                    {conv.messageCount || conv.messages?.length || 0} messages
                                </p>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); handleDelete(conv._id); }}
                                className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all"
                            >
                                <Trash2 size={16} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-dark-900/30 rounded-2xl border border-dark-800 overflow-hidden">
                {currentConversation ? (
                    <>
                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            <AnimatePresence>
                                {currentConversation.messages?.map((msg, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[85%] group ${msg.role === 'user' ? 'order-2' : ''}`}>
                                            <div className={`rounded-2xl p-4 ${msg.role === 'user'
                                                ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white'
                                                : 'bg-dark-800 border border-dark-700'
                                                }`}>
                                                {msg.role === 'assistant' ? (
                                                    <div className="ai-response">
                                                        <ReactMarkdown
                                                            remarkPlugins={[remarkGfm, remarkMath]}
                                                            rehypePlugins={[rehypeKatex]}
                                                            components={{
                                                                // Headings
                                                                h1: ({ children }) => (
                                                                    <h1 className="text-xl font-bold text-white mt-4 mb-3 first:mt-0 pb-2 border-b border-dark-600">
                                                                        {children}
                                                                    </h1>
                                                                ),
                                                                h2: ({ children }) => (
                                                                    <h2 className="text-lg font-semibold text-white mt-4 mb-2 first:mt-0">
                                                                        {children}
                                                                    </h2>
                                                                ),
                                                                h3: ({ children }) => (
                                                                    <h3 className="text-base font-semibold text-white mt-3 mb-2 first:mt-0">
                                                                        {children}
                                                                    </h3>
                                                                ),
                                                                // Paragraphs
                                                                p: ({ children }) => (
                                                                    <p className="text-gray-200 leading-relaxed mb-3 last:mb-0">
                                                                        {children}
                                                                    </p>
                                                                ),
                                                                // Lists
                                                                ul: ({ children }) => (
                                                                    <ul className="list-disc pl-5 mb-3 space-y-1.5 text-gray-200">
                                                                        {children}
                                                                    </ul>
                                                                ),
                                                                ol: ({ children }) => (
                                                                    <ol className="list-decimal pl-5 mb-3 space-y-1.5 text-gray-200">
                                                                        {children}
                                                                    </ol>
                                                                ),
                                                                li: ({ children }) => (
                                                                    <li className="text-gray-200 leading-relaxed">{children}</li>
                                                                ),
                                                                // Code
                                                                code: ({ inline, className, children }) => {
                                                                    if (inline) {
                                                                        return (
                                                                            <code className="bg-dark-700 text-primary-300 px-1.5 py-0.5 rounded text-sm font-mono">
                                                                                {children}
                                                                            </code>
                                                                        );
                                                                    }
                                                                    return (
                                                                        <code className={`block bg-dark-950 text-gray-300 p-4 rounded-lg overflow-x-auto text-sm font-mono ${className || ''}`}>
                                                                            {children}
                                                                        </code>
                                                                    );
                                                                },
                                                                pre: ({ children }) => (
                                                                    <pre className="mb-3 last:mb-0 overflow-hidden rounded-lg">
                                                                        {children}
                                                                    </pre>
                                                                ),
                                                                // Blockquote
                                                                blockquote: ({ children }) => (
                                                                    <blockquote className="border-l-4 border-primary-500 bg-dark-700/30 pl-4 pr-3 py-2 my-3 rounded-r-lg text-gray-300 italic">
                                                                        {children}
                                                                    </blockquote>
                                                                ),
                                                                // Links
                                                                a: ({ href, children }) => (
                                                                    <a
                                                                        href={href}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="text-primary-400 hover:text-primary-300 underline underline-offset-2"
                                                                    >
                                                                        {children}
                                                                    </a>
                                                                ),
                                                                // Strong and emphasis
                                                                strong: ({ children }) => (
                                                                    <strong className="font-bold text-white">{children}</strong>
                                                                ),
                                                                em: ({ children }) => (
                                                                    <em className="italic text-gray-300">{children}</em>
                                                                ),
                                                                // Horizontal rule
                                                                hr: () => <hr className="border-dark-600 my-4" />,
                                                                // Tables
                                                                table: ({ children }) => (
                                                                    <div className="overflow-x-auto my-3 rounded-lg border border-dark-600">
                                                                        <table className="min-w-full divide-y divide-dark-600">
                                                                            {children}
                                                                        </table>
                                                                    </div>
                                                                ),
                                                                thead: ({ children }) => (
                                                                    <thead className="bg-dark-700">{children}</thead>
                                                                ),
                                                                tbody: ({ children }) => (
                                                                    <tbody className="divide-y divide-dark-700">{children}</tbody>
                                                                ),
                                                                th: ({ children }) => (
                                                                    <th className="px-4 py-2 text-left text-sm font-semibold text-white">
                                                                        {children}
                                                                    </th>
                                                                ),
                                                                td: ({ children }) => (
                                                                    <td className="px-4 py-2 text-sm text-gray-300">{children}</td>
                                                                ),
                                                            }}
                                                        >
                                                            {preprocessContent(msg.content)}
                                                        </ReactMarkdown>
                                                    </div>
                                                ) : (
                                                    <p className="text-white leading-relaxed">{msg.content}</p>
                                                )}
                                            </div>

                                            {/* Message Actions */}
                                            {msg.role === 'assistant' && (
                                                <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => handleCopy(msg.content)}
                                                        className="p-1.5 text-dark-500 hover:text-white hover:bg-dark-800 rounded-lg transition-colors"
                                                        title="Copy"
                                                    >
                                                        <Copy size={14} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleSaveToKnowledge(msg.content)}
                                                        className="p-1.5 text-dark-500 hover:text-primary-400 hover:bg-dark-800 rounded-lg transition-colors"
                                                        title="Save to Knowledge"
                                                    >
                                                        <BookmarkPlus size={14} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {isSending && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex justify-start"
                                >
                                    <div className="bg-dark-800 border border-dark-700 rounded-2xl p-4 flex items-center gap-3">
                                        <Loader size="sm" />
                                        <span className="text-dark-400">AI is thinking...</span>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="p-4 border-t border-dark-800">
                            <div className="flex gap-3">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask anything..."
                                    className="flex-1 input-primary"
                                    disabled={isSending}
                                />
                                <Button type="submit" disabled={!input.trim() || isSending}>
                                    <Send size={20} />
                                </Button>
                            </div>
                        </form>
                    </>
                ) : (
                    <EmptyState
                        icon={Sparkles}
                        title="Start a Conversation"
                        description="Select a conversation from the sidebar or create a new one to start chatting with AI."
                        action={
                            <Button onClick={handleNewChat}>
                                <Plus size={20} />
                                New Chat
                            </Button>
                        }
                    />
                )}
            </div>
        </div>
    );
}
