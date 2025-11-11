import { Platform } from 'react-native';
import ImageResizer from 'react-native-image-resizer';
import RNFS from 'react-native-fs';

/**
 * Resize an image
 * @param {string} imagePath - Path to the image
 * @param {number} maxWidth - Maximum width
 * @param {number} maxHeight - Maximum height
 * @param {string} compressFormat - Compression format (JPEG, PNG)
 * @param {number} quality - Image quality (0-100)
 * @returns {Promise<Object>} Resized image information
 */
export const resizeImage = async (
  imagePath,
  maxWidth = 1024,
  maxHeight = 1024,
  compressFormat = 'JPEG',
  quality = 80
) => {
  try {
    const resizedImage = await ImageResizer.createResizedImage(
      imagePath,
      maxWidth,
      maxHeight,
      compressFormat,
      quality
    );
    return resizedImage;
  } catch (error) {
    console.error('Error resizing image:', error);
    throw error;
  }
};

/**
 * Convert image to base64
 * @param {string} imagePath - Path to the image
 * @returns {Promise<string>} Base64 encoded image
 */
export const imageToBase64 = async (imagePath) => {
  try {
    const base64 = await RNFS.readFile(imagePath, 'base64');
    return base64;
  } catch (error) {
    console.error('Error converting image to base64:', error);
    throw error;
  }
};

/**
 * Get image dimensions
 * @param {string} imagePath - Path to the image
 * @returns {Promise<Object>} Image dimensions
 */
export const getImageDimensions = async (imagePath) => {
  try {
    // This would require a library like react-native-image-size
    // For now, we'll return a placeholder
    return { width: 0, height: 0 };
  } catch (error) {
    console.error('Error getting image dimensions:', error);
    return { width: 0, height: 0 };
  }
};

/**
 * Check if image is valid
 * @param {string} imagePath - Path to the image
 * @returns {Promise<boolean>} Whether image is valid
 */
export const isImageValid = async (imagePath) => {
  try {
    const exists = await RNFS.exists(imagePath);
    if (!exists) return false;
    
    // Check file extension
    const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
    const extension = imagePath.substring(imagePath.lastIndexOf('.')).toLowerCase();
    
    return validExtensions.includes(extension);
  } catch (error) {
    console.error('Error validating image:', error);
    return false;
  }
};

/**
 * Get image file size
 * @param {string} imagePath - Path to the image
 * @returns {Promise<number>} File size in bytes
 */
export const getImageFileSize = async (imagePath) => {
  try {
    const stat = await RNFS.stat(imagePath);
    return parseInt(stat.size);
  } catch (error) {
    console.error('Error getting image file size:', error);
    return 0;
  }
};

/**
 * Compress image
 * @param {string} imagePath - Path to the image
 * @param {number} quality - Compression quality (0-100)
 * @returns {Promise<Object>} Compressed image information
 */
export const compressImage = async (imagePath, quality = 80) => {
  try {
    // Get image dimensions
    const { width, height } = await getImageDimensions(imagePath);
    
    // Resize with compression
    const compressedImage = await resizeImage(
      imagePath,
      width,
      height,
      'JPEG',
      quality
    );
    
    return compressedImage;
  } catch (error) {
    console.error('Error compressing image:', error);
    throw error;
  }
};