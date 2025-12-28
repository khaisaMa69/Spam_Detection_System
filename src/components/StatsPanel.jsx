import React from 'react';
import { TrendingUp, Mail, Brain, Activity } from 'lucide-react';

const StatsPanel = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {/* Model Accuracy Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium">Model Accuracy</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{stats.accuracy}%</p>
          </div>
          <TrendingUp className="w-10 h-10 text-green-600" />
        </div>
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full"
              style={{ width: `${stats.accuracy}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Total Processed Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium">Total Processed</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{stats.totalProcessed}</p>
          </div>
          <Mail className="w-10 h-10 text-blue-600" />
        </div>
        <p className="text-xs text-gray-500 mt-3">Messages analyzed</p>
      </div>

      {/* Spam Detected Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium">Spam Detected</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{stats.spamDetected || 0}</p>
          </div>
          <Activity className="w-10 h-10 text-red-600" />
        </div>
        <p className="text-xs text-gray-500 mt-3">Blocked threats</p>
      </div>

      {/* Algorithm Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium">Algorithm</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">Naive Bayes</p>
          </div>
          <Brain className="w-10 h-10 text-purple-600" />
        </div>
        <p className="text-xs text-gray-500 mt-3">Classification model</p>
      </div>
    </div>
  );
};

export default StatsPanel;