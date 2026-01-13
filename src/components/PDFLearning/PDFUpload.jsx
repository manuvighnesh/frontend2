// src/components/PDFLearning/PDFUpload.jsx
import React from 'react';
import { Upload } from 'lucide-react';

const PDFUpload = ({ onFileUpload, uploading }) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <Upload className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Your PDF</h2>
        <p className="text-gray-600 mb-6">
          Upload a PDF document to start learning. After upload, you can generate flashcards, 
          quizzes, notes, summaries, and ask questions.
        </p>
        <label className="inline-block">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => onFileUpload(e.target.files[0])}
            className="hidden"
            disabled={uploading}
          />
          <span className="cursor-pointer bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 inline-block">
            {uploading ? 'Uploading...' : 'Choose PDF File'}
          </span>
        </label>
        <p className="text-sm text-gray-500 mt-4">Only PDF files are supported</p>
      </div>
    </div>
  );
};

export default PDFUpload;