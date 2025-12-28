import React from 'react';
import { Shield, Loader, X } from 'lucide-react';
import ResultDisplay from './ResultDisplay';

const DetectionPanel = ({ 
  message, 
  setMessage, 
  handleAnalyze, 
  handleClear,
  loading, 
  modelTrained, 
  result 
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Analyze Message</h2>
        {message && (
          <button
            onClick={handleClear}
            className="text-gray-400 hover:text-red-600 transition-colors"
            title="Clear message"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter email or message to analyze...&#10;&#10;Example: 'Congratulations! You've won $1000. Click here to claim!'"
        className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none resize-none text-gray-700 placeholder-gray-400"
        disabled={!modelTrained}
      />

      <div className="flex gap-3 mt-4">
        <button
          onClick={handleAnalyze}
          disabled={!message.trim() || loading || !modelTrained}
          className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
        >
          {loading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Shield className="w-5 h-5" />
              Detect Spam
            </>
          )}
        </button>
        
        {message && !loading && (
          <button
            onClick={handleClear}
            className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-red-500 hover:text-red-600 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {result && <ResultDisplay result={result} />}
    </div>
  );
};

export default DetectionPanel;