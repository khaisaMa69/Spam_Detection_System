import React from 'react';
import { Shield } from 'lucide-react';

const Header = () => {
  return (
    <div className="text-center mb-8 mt-8">
      <div className="flex justify-center items-center gap-3 mb-4">
        <div className="relative">
          <Shield className="w-12 h-12 text-indigo-600" />
          <div className="absolute inset-0 w-12 h-12 bg-indigo-600 opacity-20 blur-xl animate-pulse"></div>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Spam Detection System
        </h1>
      </div>
      <p className="text-gray-600 text-lg">AI-Powered Email & Message Classification</p>
      <p className="text-gray-500 text-sm mt-2">Built with React & Machine Learning</p>
    </div>
  );
};

export default Header;