import React from 'react';
import { Github, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <div className="mt-12 pb-8">
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-700 font-semibold">
              Spam Detection System
            </p>
            <p className="text-sm text-gray-500">
              Powered by Machine Learning • Built with React
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="mailto:contact@example.com"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;