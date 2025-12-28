import React from 'react';
import { exampleMessages } from '../data/examples';
import { Mail, MessageSquare } from 'lucide-react';

const ExampleMessages = ({ setMessage, modelTrained }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-bold text-gray-800">Try Examples</h3>
      </div>
      
      <p className="text-sm text-gray-600 mb-4">
        Click any example below to instantly test the detector
      </p>
      
      <div className="space-y-3">
        {exampleMessages.map((example, idx) => (
          <button
            key={idx}
            onClick={() => setMessage(example.text)}
            disabled={!modelTrained}
            className="w-full p-4 text-left bg-gradient-to-r from-gray-50 to-gray-100 hover:from-indigo-50 hover:to-purple-50 rounded-lg text-sm text-gray-700 transition-all disabled:opacity-50 border border-gray-200 hover:border-indigo-300 group"
          >
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-1 text-gray-400 group-hover:text-indigo-600" />
              <div className="flex-1">
                <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mb-2 ${
                  example.type === 'spam' 
                    ? 'bg-red-100 text-red-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {example.type.toUpperCase()}
                </span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {example.text.length > 80 
                    ? example.text.substring(0, 80) + '...' 
                    : example.text}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleMessages;