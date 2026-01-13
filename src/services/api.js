// src/services/api.js
import { API_BASE, API_ENDPOINTS, ERROR_MESSAGES } from './apiConstants';

// Helper function for error handling
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || ERROR_MESSAGES.SERVER_ERROR);
  }
  return response.json();
};

export const api = {
  // Health check
  healthCheck: async () => {
    try {
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.HEALTH}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // Auth
  login: async (name, email) => {
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.LOGIN}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // PDF Upload
  uploadPDF: async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.UPLOAD}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // Flashcards
  generateFlashcards: async (documentId, topic, count, difficulty) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      if (topic) formData.append('topic', topic);
      formData.append('count', count.toString());
      formData.append('difficulty', difficulty);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.FLASHCARDS}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // Quiz
  generateQuiz: async (documentId, topic, numQuestions, difficulty) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      if (topic) formData.append('topic', topic);
      formData.append('num_questions', numQuestions.toString());
      formData.append('difficulty', difficulty);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.QUIZ}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // Summary
  generateSummary: async (documentId, style, target) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      formData.append('style', style);
      formData.append('target', target);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUMMARY}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // Notes
  generateNotes: async (documentId, depth, formatType, topic) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      formData.append('depth', depth);
      formData.append('format_type', formatType);
      if (topic) formData.append('topic', topic);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.NOTES}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // Q&A
  askQuestion: async (documentId, question) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      formData.append('question', question);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.QA}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // Topic Learning
  learnTopic: async (topic, level) => {
    try {
      const dummyDocumentId = "dummy_topic_learning_id";
      const formData = new FormData();
      formData.append('document_id', dummyDocumentId);
      formData.append('topic', topic);
      formData.append('level', level);
      
      const response = await fetch(`${API_BASE}${API_ENDPOINTS.TOPIC_LEARNING}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },
};

export default api;