import { motion } from 'framer-motion';

export function Loader({ size = 'md', className = '' }) {
    const sizes = {
        sm: 'w-6 h-6',
        md: 'w-10 h-10',
        lg: 'w-16 h-16'
    };

    return (
        <div className={`spinner ${sizes[size]} ${className}`} />
    );
}

export function PageLoader() {
    return (
        <div className="min-h-[400px] flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4"
            >
                <Loader size="lg" />
                <p className="text-dark-400 animate-pulse">Loading...</p>
            </motion.div>
        </div>
    );
}

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    className = '',
    ...props
}) {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        ghost: 'btn-ghost',
        danger: 'px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-500 transition-all duration-300 active:scale-95'
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: '',
        lg: 'px-8 py-4 text-lg'
    };

    return (
        <button
            className={`${variants[variant]} ${sizes[size]} ${className} inline-flex items-center justify-center gap-2`}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <Loader size="sm" />}
            {children}
        </button>
    );
}

export function Input({ label, error, className = '', ...props }) {
    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-medium text-dark-300">{label}</label>
            )}
            <input
                className={`input-primary ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
                {...props}
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
        </div>
    );
}

export function TextArea({ label, error, className = '', ...props }) {
    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-medium text-dark-300">{label}</label>
            )}
            <textarea
                className={`input-primary min-h-[120px] resize-none ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
                {...props}
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
        </div>
    );
}

export function Select({ label, options, error, className = '', ...props }) {
    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-medium text-dark-300">{label}</label>
            )}
            <select
                className={`input-primary ${error ? 'border-red-500' : ''} ${className}`}
                {...props}
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            {error && <p className="text-sm text-red-400">{error}</p>}
        </div>
    );
}

export function Card({ children, className = '', hover = false, ...props }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${hover ? 'card-hover' : 'card'} ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export function EmptyState({ icon: Icon, title, description, action }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center"
        >
            {Icon && (
                <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-dark-500" />
                </div>
            )}
            <h3 className="text-xl font-semibold text-dark-200 mb-2">{title}</h3>
            <p className="text-dark-400 max-w-md mb-6">{description}</p>
            {action}
        </motion.div>
    );
}

export function Badge({ children, variant = 'default', className = '' }) {
    const variants = {
        default: 'bg-dark-700 text-dark-300',
        primary: 'bg-primary-500/20 text-primary-400 border border-primary-500/30',
        success: 'bg-green-500/20 text-green-400 border border-green-500/30',
        warning: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
        danger: 'bg-red-500/20 text-red-400 border border-red-500/30'
    };

    return (
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
}
