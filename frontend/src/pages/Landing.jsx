import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Sparkles,
    MessageCircle,
    BookOpen,
    Layers,
    Brain,
    Zap,
    Shield,
    ArrowRight,
    Star,
    CheckCircle2,
    Play,
    Users,
    TrendingUp,
    Lightbulb,
    Menu,
    X
} from 'lucide-react';

const features = [
    {
        icon: MessageCircle,
        title: 'AI-Powered Chat',
        description: 'Have intelligent conversations with our advanced AI assistant. Get answers, explanations, and insights on any topic.',
        color: 'from-purple-500 to-pink-500'
    },
    {
        icon: BookOpen,
        title: 'Smart Knowledge Base',
        description: 'Save and organize important information. AI automatically generates summaries and extracts key topics.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Layers,
        title: 'AI Flashcard Generator',
        description: 'Turn any content into interactive flashcards instantly. Perfect for studying and memorization.',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Brain,
        title: 'Personalized Learning',
        description: 'Our AI adapts to your learning style and tracks your progress for optimal knowledge retention.',
        color: 'from-orange-500 to-yellow-500'
    }
];

const stats = [
    { value: '10K+', label: 'Active Users' },
    { value: '1M+', label: 'Knowledge Items' },
    { value: '5M+', label: 'Flashcards Created' },
    { value: '99.9%', label: 'Uptime' }
];

const benefits = [
    'Unlimited AI conversations',
    'Auto-generated summaries',
    'Smart tagging system',
    'Spaced repetition learning',
    'Export your data anytime',
    'Privacy-first approach'
];

const testimonials = [
    {
        name: 'Sarah Chen',
        role: 'Medical Student',
        avatar: 'S',
        content: 'Knowledge Hub transformed how I study. The AI flashcards save me hours of prep time!',
        rating: 5
    },
    {
        name: 'James Wilson',
        role: 'Software Engineer',
        avatar: 'J',
        content: 'Finally a tool that helps me organize all my technical notes. The AI summaries are incredibly accurate.',
        rating: 5
    },
    {
        name: 'Emily Rodriguez',
        role: 'Research Scientist',
        avatar: 'E',
        content: 'The chat feature is like having a brilliant research assistant available 24/7.',
        rating: 5
    }
];

export default function Landing() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-dark-950 overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-xl border-b border-dark-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 sm:gap-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                            </div>
                            <span className="font-bold text-lg sm:text-xl gradient-text">Knowledge Hub</span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden sm:flex items-center gap-4">
                            <Link
                                to="/login"
                                className="text-dark-300 hover:text-white transition-colors font-medium px-4 py-2"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/register"
                                className="btn-primary flex items-center gap-2 text-sm"
                            >
                                Get Started
                                <ArrowRight size={16} />
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="sm:hidden p-2 text-dark-400 hover:text-white"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="sm:hidden bg-dark-900 border-t border-dark-800 px-4 py-4 space-y-3"
                    >
                        <Link
                            to="/login"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block w-full text-center py-3 text-dark-300 hover:text-white transition-colors font-medium border border-dark-700 rounded-lg"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/register"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block w-full text-center py-3 btn-primary"
                        >
                            Get Started Free
                        </Link>
                    </motion.div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-20 px-4">
                {/* Background Effects - Hidden on mobile for performance */}
                <div className="absolute inset-0 overflow-hidden hidden sm:block">
                    <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary-500/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-purple-500/20 rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-500/10 border border-primary-500/30 rounded-full mb-6 sm:mb-8"
                        >
                            <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-primary-400" />
                            <span className="text-xs sm:text-sm text-primary-300 font-medium">Powered by Advanced AI</span>
                        </motion.div>

                        {/* Headline */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 sm:mb-6 px-2">
                            Your{' '}
                            <span className="gradient-text">AI-Powered</span>
                            <br className="hidden sm:block" />
                            <span className="sm:hidden"> </span>
                            Learning Companion
                        </h1>

                        <p className="text-base sm:text-lg lg:text-xl text-dark-300 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-2">
                            Transform the way you learn and organize knowledge. Chat with AI, save important information,
                            and create flashcards instantly.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
                            <Link
                                to="/register"
                                className="btn-primary w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 flex items-center justify-center gap-2 shadow-2xl shadow-primary-500/25"
                            >
                                <Sparkles size={18} />
                                Start Learning Free
                            </Link>
                            <a
                                href="#features"
                                className="btn-secondary w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 flex items-center justify-center gap-2"
                            >
                                <Play size={18} />
                                See How It Works
                            </a>
                        </div>

                        {/* Trust Indicators */}
                        <div className="mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-dark-400 px-2">
                            <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                                <span className="text-xs sm:text-sm">Secure & Private</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary-400" />
                                <span className="text-xs sm:text-sm">No Credit Card</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                                <span className="text-xs sm:text-sm">10,000+ Learners</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Hero Visual - Simplified on mobile */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="mt-10 sm:mt-16 relative px-2"
                    >
                        <div className="bg-gradient-to-b from-dark-800/50 to-dark-900/50 backdrop-blur-xl border border-dark-700/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 max-w-5xl mx-auto shadow-2xl">
                            {/* Browser-like header */}
                            <div className="flex items-center gap-2 pb-3 sm:pb-4 border-b border-dark-700/50">
                                <div className="flex gap-1.5 sm:gap-2">
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500/60" />
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500/60" />
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500/60" />
                                </div>
                                <div className="flex-1 text-center">
                                    <div className="inline-block bg-dark-700/50 rounded-lg px-3 sm:px-4 py-1 text-[10px] sm:text-xs text-dark-400">
                                        knowledge-hub.app
                                    </div>
                                </div>
                            </div>

                            {/* App Preview - Stack on mobile */}
                            <div className="pt-3 sm:pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                                {/* Chat Preview */}
                                <div className="bg-dark-800/50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-dark-700/50">
                                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary-500/20 flex items-center justify-center">
                                            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-400" />
                                        </div>
                                        <span className="font-medium text-sm">AI Chat</span>
                                    </div>
                                    <div className="space-y-2 sm:space-y-3">
                                        <div className="bg-dark-700/50 rounded-lg p-2.5 sm:p-3 text-xs sm:text-sm text-dark-300">
                                            Explain quantum computing...
                                        </div>
                                        <div className="bg-primary-500/20 rounded-lg p-2.5 sm:p-3 text-xs sm:text-sm text-primary-200">
                                            Quantum computing uses qubits...
                                        </div>
                                    </div>
                                </div>

                                {/* Knowledge Preview */}
                                <div className="bg-dark-800/50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-dark-700/50">
                                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                                        </div>
                                        <span className="font-medium text-sm">Knowledge Base</span>
                                    </div>
                                    <div className="space-y-2">
                                        {['Machine Learning', 'Data Structures', 'React Hooks'].map((item, i) => (
                                            <div key={i} className="bg-dark-700/50 rounded-lg p-2.5 sm:p-3 text-xs sm:text-sm flex items-center gap-2">
                                                <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 flex-shrink-0" />
                                                <span className="text-dark-300 truncate">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Flashcards Preview - Hidden on small mobile */}
                                <div className="hidden sm:block lg:block bg-dark-800/50 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-dark-700/50 sm:col-span-2 lg:col-span-1">
                                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                                            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400" />
                                        </div>
                                        <span className="font-medium text-sm">Flashcards</span>
                                    </div>
                                    <div className="bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-primary-500/30">
                                        <p className="text-[10px] sm:text-xs text-dark-400 mb-1.5 sm:mb-2">Question:</p>
                                        <p className="font-medium text-xs sm:text-sm mb-3 sm:mb-4">What is Big O notation?</p>
                                        <p className="text-[10px] sm:text-xs text-primary-400">Click to reveal answer...</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-10 sm:py-16 px-4 border-y border-dark-800/50 bg-dark-900/30">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center"
                            >
                                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text">{stat.value}</p>
                                <p className="text-dark-400 mt-1 text-xs sm:text-sm lg:text-base">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-16 sm:py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10 sm:mb-16 px-2"
                    >
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                            Everything You Need to <span className="gradient-text">Learn Smarter</span>
                        </h2>
                        <p className="text-dark-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                            Powerful AI tools designed to accelerate your learning and help you retain knowledge longer.
                        </p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                        {features.map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group p-5 sm:p-6 bg-dark-900/50 border border-dark-800 rounded-xl sm:rounded-2xl hover:border-dark-700 transition-all duration-300"
                            >
                                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{feature.title}</h3>
                                <p className="text-dark-400 text-sm sm:text-base leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-dark-900/50 to-transparent">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="px-2"
                        >
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
                                Why Choose <span className="gradient-text">Knowledge Hub</span>?
                            </h2>
                            <p className="text-dark-400 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
                                Join thousands of learners who have transformed their study habits with our AI-powered platform.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                {benefits.map((benefit, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary-400 flex-shrink-0" />
                                        <span className="text-dark-300 text-sm sm:text-base">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative px-2"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-2xl sm:rounded-3xl blur-2xl" />
                            <div className="relative bg-dark-800/50 backdrop-blur-xl border border-dark-700 rounded-xl sm:rounded-2xl p-5 sm:p-8">
                                <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-base sm:text-lg">Learning Progress</p>
                                        <p className="text-dark-400 text-xs sm:text-sm">This month</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-xs sm:text-sm mb-2">
                                            <span className="text-dark-400">Knowledge Items</span>
                                            <span className="text-primary-400">+45</span>
                                        </div>
                                        <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                                            <div className="h-full w-[75%] bg-gradient-to-r from-primary-500 to-purple-500 rounded-full" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs sm:text-sm mb-2">
                                            <span className="text-dark-400">Flashcards Reviewed</span>
                                            <span className="text-green-400">+128</span>
                                        </div>
                                        <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                                            <div className="h-full w-[90%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs sm:text-sm mb-2">
                                            <span className="text-dark-400">AI Conversations</span>
                                            <span className="text-blue-400">+32</span>
                                        </div>
                                        <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                                            <div className="h-full w-[60%] bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 sm:py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10 sm:mb-16 px-2"
                    >
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                            Loved by <span className="gradient-text">Learners</span> Worldwide
                        </h2>
                        <p className="text-dark-400 text-sm sm:text-base lg:text-lg">
                            See what our users have to say about their experience.
                        </p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {testimonials.map((testimonial, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-dark-900/50 border border-dark-800 rounded-xl sm:rounded-2xl p-5 sm:p-6"
                            >
                                <div className="flex gap-1 mb-3 sm:mb-4">
                                    {[...Array(testimonial.rating)].map((_, j) => (
                                        <Star key={j} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-dark-300 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">"{testimonial.content}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center font-bold text-white text-sm">
                                        {testimonial.avatar}
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm sm:text-base">{testimonial.name}</p>
                                        <p className="text-xs sm:text-sm text-dark-400">{testimonial.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 sm:py-24 px-4">
                <div className="max-w-4xl mx-auto px-2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/30 to-purple-500/30 rounded-2xl sm:rounded-3xl blur-2xl" />
                        <div className="relative bg-gradient-to-r from-primary-900/50 to-purple-900/50 border border-primary-500/30 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                                Ready to Supercharge Your Learning?
                            </h2>
                            <p className="text-dark-300 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
                                Join thousands of learners who are already using AI to study smarter, not harder.
                            </p>
                            <Link
                                to="/register"
                                className="btn-primary text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4 inline-flex items-center gap-2"
                            >
                                <Sparkles size={18} />
                                Get Started For Free
                                <ArrowRight size={18} />
                            </Link>
                            <p className="text-dark-400 text-xs sm:text-sm mt-4">
                                No credit card required · Free forever plan available
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 sm:py-12 px-4 border-t border-dark-800">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
                                <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                            </div>
                            <span className="font-bold text-base sm:text-lg">Knowledge Hub</span>
                        </div>
                        <div className="flex items-center gap-6 text-dark-400 text-sm">
                            <a href="#" className="hover:text-white transition-colors">Privacy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms</a>
                            <a href="#" className="hover:text-white transition-colors">Contact</a>
                        </div>
                        <p className="text-dark-500 text-xs sm:text-sm">
                            © 2026 Knowledge Hub. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
