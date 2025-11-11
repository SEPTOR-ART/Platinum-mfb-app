import { Platform } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { requestCameraPermission } from './permissions';
import { resizeImage, compressImage } from './image';

/**
 * Launch camera to take a photo
 * @param {Object} options - Camera options
 * @returns {Promise<Object>} Photo information
 */
export const takePhoto = async (options = {}) => {
  try {
    // Request camera permission
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      throw new Error('Camera permission denied');
    }
    
    // Default options
    const defaultOptions = {
      mediaType: 'photo',
      quality: 0.8,
      maxWidth: 1024,
      maxHeight: 1024,
      includeBase64: false,
      saveToPhotos: false,
    };
    
    const cameraOptions = { ...defaultOptions, ...options };
    
    return new Promise((resolve, reject) => {
      launchCamera(cameraOptions, (response) => {
        if (response.didCancel) {
          reject(new Error('User cancelled camera'));
        } else if (response.errorCode) {
          reject(new Error(response.errorMessage));
        } else if (response.assets && response.assets.length > 0) {
          resolve(response.assets[0]);
        } else {
          reject(new Error('No image captured'));
        }
      });
    });
  } catch (error) {
    console.error('Error taking photo:', error);
    throw error;
  }
};

/**
 * Select image from gallery
 * @param {Object} options - Gallery options
 * @returns {Promise<Object>} Image information
 */
export const selectImageFromGallery = async (options = {}) => {
  try {
    // Default options
    const defaultOptions = {
      mediaType: 'photo',
      quality: 0.8,
      maxWidth: 1024,
      maxHeight: 1024,
      includeBase64: false,
    };
    
    const galleryOptions = { ...defaultOptions, ...options };
    
    return new Promise((resolve, reject) => {
      launchImageLibrary(galleryOptions, (response) => {
        if (response.didCancel) {
          reject(new Error('User cancelled image selection'));
        } else if (response.errorCode) {
          reject(new Error(response.errorMessage));
        } else if (response.assets && response.assets.length > 0) {
          resolve(response.assets[0]);
        } else {
          reject(new Error('No image selected'));
        }
      });
    });
  } catch (error) {
    console.error('Error selecting image from gallery:', error);
    throw error;
  }
};

/**
 * Capture document image
 * @param {Object} options - Capture options
 * @returns {Promise<Object>} Document image information
 */
export const captureDocument = async (options = {}) => {
  try {
    // Take photo
    const photo = await takePhoto({
      ...options,
      mediaType: 'photo',
    });
    
    // Resize and compress the image
    if (photo.uri) {
      const resizedImage = await resizeImage(photo.uri, 1024, 1024, 'JPEG', 80);
      return {
        ...photo,
        resizedUri: resizedImage.uri,
        fileSize: resizedImage.size,
      };
    }
    
    return photo;
  } catch (error) {
    console.error('Error capturing document:', error);
    throw error;
  }
};

/**
 * Capture selfie image
 * @param {Object} options - Capture options
 * @returns {Promise<Object>} Selfie image information
 */
export const captureSelfie = async (options = {}) => {
  try {
    // Take photo with front camera
    const photo = await takePhoto({
      ...options,
      cameraType: 'front',
    });
    
    // Resize and compress the image
    if (photo.uri) {
      const resizedImage = await resizeImage(photo.uri, 512, 512, 'JPEG', 70);
      return {
        ...photo,
        resizedUri: resizedImage.uri,
        fileSize: resizedImage.size,
      };
    }
    
    return photo;
  } catch (error) {
    console.error('Error capturing selfie:', error);
    throw error;
  }
};

/**
 * Validate captured image
 * @param {Object} image - Image object
 * @returns {Promise<boolean>} Whether image is valid
 */
export const validateCapturedImage = async (image) => {
  try {
    if (!image || !image.uri) {
      return false;
    }
    
    // Check file size (max 5MB)
    if (image.fileSize && image.fileSize > 5 * 1024 * 1024) {
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error validating captured image:', error);
    return false;
  }
};