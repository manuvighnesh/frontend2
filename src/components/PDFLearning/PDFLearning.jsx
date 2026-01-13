// src/components/PDFLearning/PDFLearning.jsx
import React, { useState } from 'react';
import Navbar from '../Layout/Navbar';
import PDFUpload from './PDFUpload';
import Sidebar from './Sidebar';
import FlashcardsTab from './FlashcardsTab';
import QuizTab from './QuizTab';
import SummaryTab from './SummaryTab';
import NotesTab from './NotesTab';
import QATab from './QATab';
import ResultDisplay from './ResultDisplay';
import { api } from '../../services/api';

const PDFLearning = ({ user, onBack }) => {
  const [currentDocument, setCurrentDocument] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleFileUpload = async (file) => {
    if (!file) return;

    setUploading(true);
    try {
      const data = await api.uploadPDF(file);
      
      if (data.document_id) {
        setCurrentDocument({
          id: data.document_id,
          filename: file.name,
          pages: data.pages
        });
        setActiveTab('flashcards');
        alert('PDF uploaded successfully! You can now generate learning materials.');
      } else {
        throw new Error(data.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert(`Error uploading PDF: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleGenerateFlashcards = async (params) => {
    setLoading(true);
    setResult('');
    try {
      const data = await api.generateFlashcards(
        currentDocument.id,
        params.topic,
        params.count,
        params.difficulty
      );
      setResult(data.flashcards || data.result || 'No flashcards generated');
    } catch (error) {
      console.error('Error generating flashcards:', error);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuiz = async (params) => {
    setLoading(true);
    setResult('');
    try {
      const data = await api.generateQuiz(
        currentDocument.id,
        params.topic,
        params.count,
        params.difficulty
      );
      setResult(data.quiz || data.result || 'No quiz generated');
    } catch (error) {
      console.error('Error generating quiz:', error);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSummary = async (params) => {
    setLoading(true);
    setResult('');
    try {
      const data = await api.generateSummary(
        currentDocument.id,
        params.style,
        params.target
      );
      setResult(data.summary || data.result || 'No summary generated');
    } catch (error) {
      console.error('Error generating summary:', error);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateNotes = async (params) => {
    setLoading(true);
    setResult('');
    try {
      const data = await api.generateNotes(
        currentDocument.id,
        params.depth,
        params.format,
        params.topic
      );
      setResult(data.notes || data.result || 'No notes generated');
    } catch (error) {
      console.error('Error generating notes:', error);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAskQuestion = async (question) => {
    setLoading(true);
    setResult('');
    try {
      const data = await api.askQuestion(currentDocument.id, question);
      setResult(data.answer || data.result || 'No answer generated');
    } catch (error) {
      console.error('Error getting answer:', error);
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        user={user} 
        onLogout={onBack} 
        title="PDF Learning" 
        onBack={onBack} 
        showBack={true} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!currentDocument ? (
          <PDFUpload onFileUpload={handleFileUpload} uploading={uploading} />
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                {activeTab === 'flashcards' && (
                  <FlashcardsTab 
                    onGenerate={handleGenerateFlashcards} 
                    loading={loading} 
                  />
                )}
                {activeTab === 'quiz' && (
                  <QuizTab 
                    onGenerate={handleGenerateQuiz} 
                    loading={loading} 
                  />
                )}
                {activeTab === 'summary' && (
                  <SummaryTab 
                    onGenerate={handleGenerateSummary} 
                    loading={loading} 
                  />
                )}
                {activeTab === 'notes' && (
                  <NotesTab 
                    onGenerate={handleGenerateNotes} 
                    loading={loading} 
                  />
                )}
                {activeTab === 'qa' && (
                  <QATab 
                    onAsk={handleAskQuestion} 
                    loading={loading} 
                  />
                )}
              </div>

              {result && (
                <ResultDisplay 
                  result={result} 
                  onClear={() => setResult('')} 
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PDFLearning;