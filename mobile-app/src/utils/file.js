import RNFS from 'react-native-fs';
import { Platform } from 'react-native';

/**
 * Save a file to the device
 * @param {string} fileName - Name of the file
 * @param {string} content - Content to save
 * @param {string} directory - Directory to save to (Documents, Cache, etc.)
 * @returns {Promise<string>} Path to the saved file
 */
export const saveFile = async (fileName, content, directory = 'Documents') => {
  try {
    const path = Platform.OS === 'ios' 
      ? `${RNFS.DocumentDirectoryPath}/${fileName}`
      : `${RNFS.ExternalDirectoryPath}/${fileName}`;
      
    await RNFS.writeFile(path, content, 'utf8');
    return path;
  } catch (error) {
    console.error('Error saving file:', error);
    throw error;
  }
};

/**
 * Read a file from the device
 * @param {string} filePath - Path to the file
 * @returns {Promise<string>} File content
 */
export const readFile = async (filePath) => {
  try {
    const content = await RNFS.readFile(filePath, 'utf8');
    return content;
  } catch (error) {
    console.error('Error reading file:', error);
    throw error;
  }
};

/**
 * Delete a file from the device
 * @param {string} filePath - Path to the file
 * @returns {Promise<boolean>} Success status
 */
export const deleteFile = async (filePath) => {
  try {
    await RNFS.unlink(filePath);
    return true;
  } catch (error) {
    console.error('Error deleting file:', error);
    return false;
  }
};

/**
 * Check if a file exists
 * @param {string} filePath - Path to the file
 * @returns {Promise<boolean>} Whether file exists
 */
export const fileExists = async (filePath) => {
  try {
    const exists = await RNFS.exists(filePath);
    return exists;
  } catch (error) {
    console.error('Error checking if file exists:', error);
    return false;
  }
};

/**
 * Get file information
 * @param {string} filePath - Path to the file
 * @returns {Promise<Object>} File information
 */
export const getFileInfo = async (filePath) => {
  try {
    const info = await RNFS.stat(filePath);
    return info;
  } catch (error) {
    console.error('Error getting file info:', error);
    return null;
  }
};

/**
 * List files in a directory
 * @param {string} directoryPath - Path to the directory
 * @returns {Promise<Array>} Array of file names
 */
export const listFiles = async (directoryPath) => {
  try {
    const files = await RNFS.readDir(directoryPath);
    return files.map(file => file.name);
  } catch (error) {
    console.error('Error listing files:', error);
    return [];
  }
};

/**
 * Create a directory
 * @param {string} directoryPath - Path to the directory
 * @returns {Promise<boolean>} Success status
 */
export const createDirectory = async (directoryPath) => {
  try {
    await RNFS.mkdir(directoryPath);
    return true;
  } catch (error) {
    console.error('Error creating directory:', error);
    return false;
  }
};