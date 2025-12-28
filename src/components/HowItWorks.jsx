import React from 'react';
import { Lightbulb } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      title: 'Text Preprocessing',
      description: 'Cleans and normalizes input text'
    },
    {
      title: 'Feature Extraction',
      description: 'Identifies spam patterns using TF-IDF'
    },
    {
      title: 'Classification',
      description: 'Naive Bayes algorithm determines spam probability'
    },
    {
      title: 'Confidence Score',
      description: 'Calculates and displays detection confidence'
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-yellow-600" />
        <h3 className="text-lg font-bold text-gray-800">How It Works</h3>
      </div>
      
      <p className="text-sm text-gray-600 mb-4">
        Our ML algorithm uses multiple detection techniques
      </p>
      
      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm shadow-lg">
              {idx + 1}
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">{step.title}</p>
              <p className="text-xs text-gray-600 mt-1">{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
        <p className="text-xs text-gray-700 leading-relaxed">
          <span className="font-semibold">Detection Methods:</span> Spam keywords, 
          excessive punctuation, ALL CAPS words, suspicious number patterns, 
          and urgency indicators.
        </p>
      </div>
    </div>
  );
};

export default HowItWorks;