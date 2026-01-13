// src/components/Layout/Navbar.jsx
import React from 'react';
import { LogOut, GraduationCap } from 'lucide-react';

const Navbar = ({ user, onLogout, title, onBack, showBack = false }) => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            {showBack && (
              <button onClick={onBack} className="text-gray-600 hover:text-gray-900">
                ← Back
              </button>
            )}
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-indigo-600" />
              <h1 className="text-xl font-bold text-gray-900">
                {title || 'Learning Assistant'}
              </h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <>
                <span className="text-gray-700">Hello, {user.name}</span>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;