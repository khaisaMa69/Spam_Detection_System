/**
 * Text preprocessing utilities for spam detection
 */

/**
 * Preprocesses text by converting to lowercase, removing punctuation,
 * and normalizing whitespace
 * @param {string} text - Raw input text
 * @returns {string} Cleaned and normalized text
 */
export const preprocessText = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')  // Remove punctuation
    .replace(/\s+/g, ' ')       // Normalize whitespace
    .trim();
};

/**
 * Calculates the ratio of capital letters in text
 * @param {string} text - Input text
 * @returns {number} Ratio of capitals (0-1)
 */
export const calculateCapsRatio = (text) => {
  const capitals = (text.match(/[A-Z]/g) || []).length;
  return text.length > 0 ? capitals / text.length : 0;
};

/**
 * Counts occurrences of a character in text
 * @param {string} text - Input text
 * @param {string} char - Character to count
 * @returns {number} Count of character occurrences
 */
export const countCharacter = (text, char) => {
  return (text.match(new RegExp(`\\${char}`, 'g')) || []).length;
};

/**
 * Checks if text contains any spam keywords
 * @param {string} text - Input text
 * @param {Array<string>} keywords - List of spam keywords
 * @returns {boolean} True if spam keyword found
 */
export const containsSpamKeyword = (text, keywords) => {
  const lowerText = text.toLowerCase();
  return keywords.some(keyword => lowerText.includes(keyword));
};