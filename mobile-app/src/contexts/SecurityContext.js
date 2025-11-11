import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppState } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { isAppInBackground, isAppInForeground, subscribeToAppStateChanges } from '../utils/appState';
import { isPINSet } from '../utils/pin';
import { isFingerprintAvailable } from '../utils/fingerprint';

const SecurityContext = createContext();

export const useSecurity = () => {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurity must be used within a SecurityProvider');
  }
  return context;
};

export const SecurityProvider = ({ children }) => {
  const [isLocked, setIsLocked] = useState(false);
  const [requiresAuth, setRequiresAuth] = useState(false);
  const [authMethod, setAuthMethod] = useState(null); // 'pin', 'biometric', 'none'
  const [appState, setAppState] = useState(AppState.currentState);
  
  const { user, isAuthenticated } = useAuth();

  // Check authentication requirements when user changes
  useEffect(() => {
    checkAuthRequirements();
  }, [user, isAuthenticated]);

  // Subscribe to app state changes
  useEffect(() => {
    const unsubscribe = subscribeToAppStateChanges(handleAppStateChange);
    return unsubscribe;
  }, []);

  const checkAuthRequirements = async () => {
    if (!isAuthenticated || !user) {
      setIsLocked(false);
      setRequiresAuth(false);
      setAuthMethod('none');
      return;
    }

    // Check if PIN is set
    const pinIsSet = await isPINSet();
    
    // Check if biometric is available
    const biometricAvailable = await isFingerprintAvailable();
    
    // Determine authentication method
    if (biometricAvailable) {
      setAuthMethod('biometric');
    } else if (pinIsSet) {
      setAuthMethod('pin');
    } else {
      setAuthMethod('none');
    }
    
    setRequiresAuth(pinIsSet || biometricAvailable);
  };

  const handleAppStateChange = useCallback((nextAppState) => {
    setAppState(nextAppState);
    
    // Lock app when going to background if authentication is required
    if (appState === 'active' && nextAppState === 'background' && requiresAuth) {
      setIsLocked(true);
    }
  }, [appState, requiresAuth]);

  const unlockApp = () => {
    setIsLocked(false);
  };

  const lockApp = () => {
    if (requiresAuth) {
      setIsLocked(true);
    }
  };

  const value = {
    isLocked,
    requiresAuth,
    authMethod,
    appState,
    unlockApp,
    lockApp,
  };

  return (
    <SecurityContext.Provider value={value}>
      {children}
    </SecurityContext.Provider>
  );
};