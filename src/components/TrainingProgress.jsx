import React from 'react';
import { Brain, Cpu } from 'lucide-react';

const TrainingProgress = ({ progress }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-indigo-100">
      <div className="flex items-center gap-3 mb-4">
        <Brain className="w-6 h-6 text-indigo-600 animate-pulse" />
        <h3 className="text-lg font-semibold text-gray-800">Training Model...</h3>
        <Cpu className="w-5 h-5 text-purple-600 ml-auto" />
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 h-4 rounded-full transition-all duration-300 relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-3">
        <p className="text-sm text-gray-600">{progress}% Complete</p>
        <p className="text-xs text-gray-500">Processing training data...</p>
      </div>
    </div>
  );
};

export default TrainingProgress;