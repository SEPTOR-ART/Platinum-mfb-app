import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useSecurity } from '../contexts/SecurityContext';
import PINAuthScreen from './PINAuthScreen';
import FingerprintAuthScreen from './FingerprintAuthScreen';

const LockScreen = ({ children }) => {
  const { isLocked, authMethod, unlockApp } = useSecurity();

  // If app is not locked, render children
  if (!isLocked) {
    return children;
  }

  // Render appropriate authentication screen based on auth method
  const renderAuthScreen = () => {
    switch (authMethod) {
      case 'pin':
        return (
          <PINAuthScreen 
            navigation={null} 
            route={{ 
              params: { 
                onSuccess: unlockApp,
                onCancel: () => console.log('Cancel pressed')
              } 
            }} 
          />
        );
      case 'biometric':
        return (
          <FingerprintAuthScreen 
            navigation={null} 
            route={{ 
              params: { 
                onSuccess: unlockApp,
                onCancel: () => console.log('Cancel pressed')
              } 
            }} 
          />
        );
      default:
        // If no auth method is set, unlock the app
        unlockApp();
        return children;
    }
  };

  return (
    <View style={styles.container}>
      {renderAuthScreen()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default LockScreen;