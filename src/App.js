// src/App.js
import React, { useState, useEffect } from 'react';
import Login from './components/Auth/Login.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import PDFLearning from './components/PDFLearning/PDFLearning.jsx';
import TopicLearning from './components/TopicLearning/TopicLearning.jsx';
import { BackendConnectionCheck, BackendError } from './components/Common/LoadingSpinner.jsx';
import { api } from './services/api.js';

function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    const checkBackend = async () => {
      try {
        await api.healthCheck();
        setBackendStatus('connected');
        console.log('✅ Backend is connected');
      } catch (error) {
        setBackendStatus('error');
        console.error('❌ Cannot connect to backend:', error);
      }
    };
    
    checkBackend();
    
    // Check for existing user session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setMode(null);
    localStorage.removeItem('user');
  };

  const handleBack = () => {
    setMode(null);
  };

  const handleRetryConnection = () => {
    setBackendStatus('checking');
    window.location.reload();
  };

  // Show backend connection status
  if (backendStatus === 'checking') {
    return <BackendConnectionCheck />;
  }

  if (backendStatus === 'error') {
    return <BackendError onRetry={handleRetryConnection} />;
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  if (!mode) {
    return <Dashboard user={user} onLogout={handleLogout} onSelectMode={setMode} />;
  }

  if (mode === 'pdf') {
    return <PDFLearning user={user} onBack={handleBack} />;
  }

  if (mode === 'topic') {
    return <TopicLearning user={user} onBack={handleBack} />;
  }

  return null;
}

export default App;