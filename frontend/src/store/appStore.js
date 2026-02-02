import { create } from 'zustand';
import { chatAPI, knowledgeAPI, flashcardAPI } from '../services/api';

export const useAppStore = create((set, get) => ({
    // Conversations
    conversations: [],
    currentConversation: null,
    isLoadingConversations: false,

    // Knowledge
    knowledge: [],
    isLoadingKnowledge: false,

    // Flashcards
    flashcards: [],
    currentDeck: null,
    isLoadingFlashcards: false,

    // UI State
    sidebarOpen: true,
    activeTab: 'dashboard',

    // Conversation Actions
    fetchConversations: async () => {
        set({ isLoadingConversations: true });
        try {
            const response = await chatAPI.getConversations();
            set({ conversations: response.data.data, isLoadingConversations: false });
        } catch (error) {
            console.error('Failed to fetch conversations:', error);
            set({ isLoadingConversations: false });
        }
    },

    setCurrentConversation: async (id) => {
        if (!id) {
            set({ currentConversation: null });
            return;
        }
        try {
            const response = await chatAPI.getConversation(id);
            set({ currentConversation: response.data.data });
        } catch (error) {
            console.error('Failed to fetch conversation:', error);
        }
    },

    createConversation: async () => {
        try {
            const response = await chatAPI.createConversation();
            const newConversation = response.data.data;
            set(state => ({
                conversations: [newConversation, ...state.conversations],
                currentConversation: newConversation
            }));
            return newConversation;
        } catch (error) {
            console.error('Failed to create conversation:', error);
            return null;
        }
    },

    sendMessage: async (conversationId, content) => {
        try {
            const response = await chatAPI.sendMessage(conversationId, content);
            const updatedConversation = response.data.data.conversation;
            set(state => ({
                currentConversation: updatedConversation,
                conversations: state.conversations.map(c =>
                    c._id === conversationId ? { ...c, ...updatedConversation } : c
                )
            }));
            return response.data.data.latestMessage;
        } catch (error) {
            console.error('Failed to send message:', error);
            return null;
        }
    },

    deleteConversation: async (id) => {
        try {
            await chatAPI.deleteConversation(id);
            set(state => ({
                conversations: state.conversations.filter(c => c._id !== id),
                currentConversation: state.currentConversation?._id === id ? null : state.currentConversation
            }));
            return true;
        } catch (error) {
            console.error('Failed to delete conversation:', error);
            return false;
        }
    },

    // Knowledge Actions
    fetchKnowledge: async (params = {}) => {
        set({ isLoadingKnowledge: true });
        try {
            const response = await knowledgeAPI.getAll(params);
            set({ knowledge: response.data.data, isLoadingKnowledge: false });
        } catch (error) {
            console.error('Failed to fetch knowledge:', error);
            set({ isLoadingKnowledge: false });
        }
    },

    createKnowledge: async (data) => {
        try {
            const response = await knowledgeAPI.create(data);
            set(state => ({
                knowledge: [response.data.data, ...state.knowledge]
            }));
            return response.data.data;
        } catch (error) {
            console.error('Failed to create knowledge:', error);
            return null;
        }
    },

    updateKnowledge: async (id, data) => {
        try {
            const response = await knowledgeAPI.update(id, data);
            set(state => ({
                knowledge: state.knowledge.map(k => k._id === id ? response.data.data : k)
            }));
            return response.data.data;
        } catch (error) {
            console.error('Failed to update knowledge:', error);
            return null;
        }
    },

    deleteKnowledge: async (id) => {
        try {
            await knowledgeAPI.delete(id);
            set(state => ({
                knowledge: state.knowledge.filter(k => k._id !== id)
            }));
            return true;
        } catch (error) {
            console.error('Failed to delete knowledge:', error);
            return false;
        }
    },

    toggleFavorite: async (id) => {
        try {
            const response = await knowledgeAPI.toggleFavorite(id);
            set(state => ({
                knowledge: state.knowledge.map(k => k._id === id ? response.data.data : k)
            }));
            return true;
        } catch (error) {
            console.error('Failed to toggle favorite:', error);
            return false;
        }
    },

    // Flashcard Actions
    fetchFlashcards: async (params = {}) => {
        set({ isLoadingFlashcards: true });
        try {
            const response = await flashcardAPI.getAll(params);
            set({ flashcards: response.data.data, isLoadingFlashcards: false });
        } catch (error) {
            console.error('Failed to fetch flashcards:', error);
            set({ isLoadingFlashcards: false });
        }
    },

    setCurrentDeck: async (id) => {
        if (!id) {
            set({ currentDeck: null });
            return;
        }
        try {
            const response = await flashcardAPI.getOne(id);
            set({ currentDeck: response.data.data });
        } catch (error) {
            console.error('Failed to fetch deck:', error);
        }
    },

    generateFlashcards: async (data) => {
        try {
            const response = await flashcardAPI.generate(data);
            set(state => ({
                flashcards: [response.data.data, ...state.flashcards]
            }));
            return response.data.data;
        } catch (error) {
            console.error('Failed to generate flashcards:', error);
            return null;
        }
    },

    reviewCard: async (deckId, cardIndex, correct) => {
        try {
            const response = await flashcardAPI.reviewCard(deckId, cardIndex, correct);
            set(state => ({
                currentDeck: response.data.data,
                flashcards: state.flashcards.map(f => f._id === deckId ? response.data.data : f)
            }));
            return true;
        } catch (error) {
            console.error('Failed to review card:', error);
            return false;
        }
    },

    deleteFlashcard: async (id) => {
        try {
            await flashcardAPI.delete(id);
            set(state => ({
                flashcards: state.flashcards.filter(f => f._id !== id),
                currentDeck: state.currentDeck?._id === id ? null : state.currentDeck
            }));
            return true;
        } catch (error) {
            console.error('Failed to delete flashcard:', error);
            return false;
        }
    },

    // UI Actions
    toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
    setActiveTab: (tab) => set({ activeTab: tab })
}));
