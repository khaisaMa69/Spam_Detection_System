import React from 'react';
import { AlertCircle, CheckCircle, Shield, AlertTriangle } from 'lucide-react';

const ResultDisplay = ({ result }) => {
  return (
    <div className={`mt-6 p-6 rounded-xl border-2 animate-fade-in ${
      result.isSpam 
        ? 'bg-red-50 border-red-200' 
        : 'bg-green-50 border-green-200'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-full ${
          result.isSpam ? 'bg-red-100' : 'bg-green-100'
        }`}>
          {result.isSpam ? (
            <AlertCircle className="w-8 h-8 text-red-600" />
          ) : (
            <CheckCircle className="w-8 h-8 text-green-600" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className={`text-xl font-bold ${
              result.isSpam ? 'text-red-700' : 'text-green-700'
            }`}>
              {result.isSpam ? 'SPAM DETECTED' : 'LEGITIMATE MESSAGE'}
            </h3>
            {result.isSpam && <AlertTriangle className="w-5 h-5 text-red-600" />}
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 mb-1">Confidence Score</p>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${
                        result.isSpam ? 'bg-red-600' : 'bg-green-600'
                      }`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>
                <span className={`text-lg font-bold ${
                  result.isSpam ? 'text-red-700' : 'text-green-700'
                }`}>
                  {result.confidence}%
                </span>
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg">
              <p className="text-sm font-semibold text-gray-700 mb-1">Detection Reason:</p>
              <p className="text-sm text-gray-600">{result.reason}</p>
            </div>

            {result.isSpam && (
              <div className="flex items-center gap-2 text-sm text-red-700 bg-red-100 p-3 rounded-lg">
                <Shield className="w-4 h-4" />
                <span className="font-medium">Recommendation: Move to spam folder</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;