import { useState } from 'react';
import ReactNativeBiometrics from 'react-native-biometrics';

export const useBiometrics = () => {
  const [biometryType, setBiometryType] = useState(null);

  // Check if biometric authentication is available
  const checkBiometricAvailability = async () => {
    try {
      const { available, biometryType } = await ReactNativeBiometrics.isSensorAvailable();
      if (available) {
        setBiometryType(biometryType);
        return true;
      }
      return false;
    } catch (error) {
      console.log('Biometric check error:', error);
      return false;
    }
  };

  // Create a biometric key pair
  const createBiometricKey = async () => {
    try {
      const { keysAlreadyExist } = await ReactNativeBiometrics.biometricKeysExist();
      
      if (!keysAlreadyExist) {
        const { publicKey } = await ReactNativeBiometrics.createKeys();
        return publicKey;
      } else {
        return null;
      }
    } catch (error) {
      console.log('Biometric key creation error:', error);
      return null;
    }
  };

  // Authenticate with biometrics
  const authenticateWithBiometrics = async () => {
    try {
      const biometricAvailable = await checkBiometricAvailability();
      
      if (!biometricAvailable) {
        throw new Error('Biometric authentication not available');
      }

      const payload = {
        promptMessage: 'Authenticate to access your account',
        cancelButtonText: 'Cancel',
      };

      const { success, error } = await ReactNativeBiometrics.simplePrompt(payload);
      
      if (success) {
        return { success: true, message: 'Authentication successful' };
      } else {
        throw new Error(error || 'Biometric authentication failed');
      }
    } catch (error) {
      console.log('Biometric authentication error:', error);
      return { success: false, message: error.message };
    }
  };

  return {
    biometryType,
    checkBiometricAvailability,
    createBiometricKey,
    authenticateWithBiometrics,
  };
};