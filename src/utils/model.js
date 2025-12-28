/* eslint-disable no-loop-func */
/**
 * Machine Learning model for spam detection
 * Implements Naive Bayes classifier with additional heuristics
 */

import { 
  preprocessText, 
  calculateCapsRatio, 
  countCharacter, 
  containsSpamKeyword 
} from './preprocessing';
import { trainingData } from '../data/dataset';

// Common spam keywords
const SPAM_KEYWORDS = [
  'winner', 'congratulations', 'free', 'click here', 'act now', 'urgent',
  'limited time', 'offer', 'claim', 'prize', 'million', 'inheritance',
  'verify now', 'account', 'suspended', 'expires', 'buy now', 'discount',
  'earn money', 'work from home', 'lose weight', 'miracle', 'guaranteed'
];

// Model state
let vocabularyMap = new Map();
let spamWordCounts = new Map();
let hamWordCounts = new Map();
let totalSpamWords = 0;
let totalHamWords = 0;
let spamPrior = 0;
let hamPrior = 0;

/**
 * Trains the Naive Bayes model on the training dataset
 * @param {Function} setProgress - Callback to update training progress
 */
export const trainModel = async (setProgress) => {
  // Reset model state
  vocabularyMap.clear();
  spamWordCounts.clear();
  hamWordCounts.clear();
  totalSpamWords = 0;
  totalHamWords = 0;

  // Calculate prior probabilities
  const spamCount = trainingData.filter(d => d.label === 'spam').length;
  const hamCount = trainingData.filter(d => d.label === 'ham').length;
  spamPrior = spamCount / trainingData.length;
  hamPrior = hamCount / trainingData.length;

 // eslint-disable-next-line no-loop-func
  for (let i = 0; i < trainingData.length; i++){
    const { text, label } = trainingData[i];
    const words = preprocessText(text).split(' ');

    words.forEach(word => {
      if (word.length > 2) {  // Ignore very short words
        vocabularyMap.set(word, true);
        
        if (label === 'spam') {
          spamWordCounts.set(word, (spamWordCounts.get(word) || 0) + 1);
          totalSpamWords++;
        } else {
          hamWordCounts.set(word, (hamWordCounts.get(word) || 0) + 1);
          totalHamWords++;
        }
      }
    });

    // Simulate training delay and update progress
    await new Promise(resolve => setTimeout(resolve, 50));
    setProgress(Math.round(((i + 1) / trainingData.length) * 100));
  }
};

/**
 * Predicts if a message is spam using Naive Bayes + heuristics
 * @param {string} message - Input message to classify
 * @returns {Object} Classification result with confidence and reasoning
 */
export const predictSpam = (message) => {
  const words = preprocessText(message).split(' ');
  const vocabSize = vocabularyMap.size;

  // Initialize log probabilities with priors
  let spamScore = Math.log(spamPrior);
  let hamScore = Math.log(hamPrior);

  // Calculate Naive Bayes probabilities
  words.forEach(word => {
    if (word.length > 2) {
      const spamWordCount = spamWordCounts.get(word) || 0;
      const hamWordCount = hamWordCounts.get(word) || 0;

      // Laplace smoothing
      const spamProb = (spamWordCount + 1) / (totalSpamWords + vocabSize);
      const hamProb = (hamWordCount + 1) / (totalHamWords + vocabSize);

      spamScore += Math.log(spamProb);
      hamScore += Math.log(hamProb);
    }
  });

  // Additional heuristic features
  const originalText = message;
  const capsRatio = calculateCapsRatio(originalText);
  const exclamationCount = countCharacter(originalText, '!');
  const dollarSigns = countCharacter(originalText, '$');
  const hasSpamKeyword = containsSpamKeyword(originalText, SPAM_KEYWORDS);

  // Adjust scores based on heuristics
  if (capsRatio > 0.3) spamScore += 2;
  if (exclamationCount > 2) spamScore += 1.5;
  if (dollarSigns > 0) spamScore += 1;
  if (hasSpamKeyword) spamScore += 3;

  // Determine classification
  const isSpam = spamScore > hamScore;
  const maxScore = Math.max(spamScore, hamScore);
  const minScore = Math.min(spamScore, hamScore);
  const confidence = Math.min(95, Math.round(((maxScore - minScore) / Math.abs(minScore)) * 100));

  // Generate reasoning
  let reason = '';
  if (isSpam) {
    const reasons = [];
    if (hasSpamKeyword) reasons.push('contains spam keywords');
    if (capsRatio > 0.3) reasons.push('excessive capitalization');
    if (exclamationCount > 2) reasons.push('multiple exclamation marks');
    if (dollarSigns > 0) reasons.push('monetary symbols detected');
    
    reason = reasons.length > 0 
      ? `Message ${reasons.join(', ')}. High spam probability based on pattern analysis.`
      : 'Statistical analysis indicates high spam probability.';
  } else {
    reason = 'Message appears legitimate with normal communication patterns and vocabulary.';
  }

  return { isSpam, confidence, reason };
};