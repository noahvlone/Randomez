import axios from 'axios';

// In production (Vercel), use relative URL. In development, use localhost
const API_URL = import.meta.env.PROD ? '/api' : (import.meta.env.VITE_API_URL || 'http://localhost:5000/api');

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/profile', data)
};

// Chat API
export const chatAPI = {
    getConversations: () => api.get('/chat/conversations'),
    getConversation: (id) => api.get(`/chat/conversations/${id}`),
    createConversation: () => api.post('/chat/conversations'),
    sendMessage: (id, content) => api.post(`/chat/conversations/${id}/message`, { content }),
    deleteConversation: (id) => api.delete(`/chat/conversations/${id}`),
    quickChat: (message) => api.post('/chat/quick', { message })
};

// Knowledge API
export const knowledgeAPI = {
    getAll: (params) => api.get('/knowledge', { params }),
    getOne: (id) => api.get(`/knowledge/${id}`),
    create: (data) => api.post('/knowledge', data),
    update: (id, data) => api.put(`/knowledge/${id}`, data),
    delete: (id) => api.delete(`/knowledge/${id}`),
    toggleFavorite: (id) => api.patch(`/knowledge/${id}/favorite`)
};

// Flashcard API
export const flashcardAPI = {
    getAll: (params) => api.get('/flashcards', { params }),
    getOne: (id) => api.get(`/flashcards/${id}`),
    create: (data) => api.post('/flashcards', data),
    generate: (data) => api.post('/flashcards/generate', data),
    update: (id, data) => api.put(`/flashcards/${id}`, data),
    reviewCard: (deckId, cardIndex, correct) =>
        api.patch(`/flashcards/${deckId}/cards/${cardIndex}/review`, { correct }),
    delete: (id) => api.delete(`/flashcards/${id}`)
};

export default api;
