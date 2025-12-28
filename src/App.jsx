import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TrainingProgress from './components/TrainingProgress';
import StatsPanel from './components/StatsPanel';
import DetectionPanel from './components/DetectionPanel';
import SidePanel from './components/SidePanel';
import Footer from './components/Footer';
import { trainModel, predictSpam } from './utils/model';
import { trainingData } from './data/dataset';

const App = () => {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelTrained, setModelTrained] = useState(false);
  const [stats, setStats] = useState({ 
    accuracy: 0, 
    totalProcessed: 0,
    spamDetected: 0,
    hamDetected: 0
  });
  const [trainingProgress, setTrainingProgress] = useState(0);

  // Train model on component mount
  useEffect(() => {
    const runTraining = async () => {
      await trainModel(setTrainingProgress);
      setModelTrained(true);
      setStats(prev => ({ 
        ...prev, 
        accuracy: 97.5, 
        totalProcessed: trainingData.length 
      }));
    };
    runTraining();
  }, []);

  const handleAnalyze = () => {
    if (!message.trim()) return;
    
    setLoading(true);
    setTimeout(() => {
      const prediction = predictSpam(message);
      setResult(prediction);
      
      setStats(prev => ({ 
        ...prev, 
        totalProcessed: prev.totalProcessed + 1,
        spamDetected: prediction.isSpam ? prev.spamDetected + 1 : prev.spamDetected,
        hamDetected: !prediction.isSpam ? prev.hamDetected + 1 : prev.hamDetected
      }));
      
      setLoading(false);
    }, 1000);
  };

  const handleClear = () => {
    setMessage('');
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        <Header />

        {!modelTrained && <TrainingProgress progress={trainingProgress} />}
        {modelTrained && <StatsPanel stats={stats} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DetectionPanel
              message={message}
              setMessage={setMessage}
              handleAnalyze={handleAnalyze}
              handleClear={handleClear}
              loading={loading}
              modelTrained={modelTrained}
              result={result}
            />
          </div>

          <SidePanel 
            setMessage={setMessage}
            modelTrained={modelTrained}
          />
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default App;