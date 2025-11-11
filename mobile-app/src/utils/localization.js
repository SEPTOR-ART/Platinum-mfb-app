import { STRINGS } from '../config/localization';

// Default language
const DEFAULT_LANGUAGE = 'en';

// Current language (in a real app, this would be stored in Redux or AsyncStorage)
let currentLanguage = DEFAULT_LANGUAGE;

/**
 * Set the current language
 * @param {string} language - Language code
 */
export const setLanguage = (language) => {
  if (STRINGS[language]) {
    currentLanguage = language;
  }
};

/**
 * Get the current language
 * @returns {string} Current language code
 */
export const getLanguage = () => {
  return currentLanguage;
};

/**
 * Get a localized string
 * @param {string} key - String key
 * @param {string} language - Optional language code (defaults to current language)
 * @returns {string} Localized string
 */
export const getString = (key, language = null) => {
  const lang = language || currentLanguage;
  
  if (STRINGS[lang] && STRINGS[lang][key]) {
    return STRINGS[lang][key];
  }
  
  // Fallback to default language
  if (STRINGS[DEFAULT_LANGUAGE] && STRINGS[DEFAULT_LANGUAGE][key]) {
    return STRINGS[DEFAULT_LANGUAGE][key];
  }
  
  // Fallback to key
  return key;
};

/**
 * Get all strings for a language
 * @param {string} language - Optional language code (defaults to current language)
 * @returns {Object} Strings object
 */
export const getStrings = (language = null) => {
  const lang = language || currentLanguage;
  return STRINGS[lang] || STRINGS[DEFAULT_LANGUAGE] || {};
};