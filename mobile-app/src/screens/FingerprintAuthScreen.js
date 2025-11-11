import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { authenticateWithFingerprint, isFingerprintAvailable, getBiometryType } from '../utils/fingerprint';
import { useAuth } from '../hooks/useAuth';

const FingerprintAuthScreen = ({ navigation, route }) => {
  const [isAvailable, setIsAvailable] = useState(false);
  const [biometryType, setBiometryType] = useState('Biometric');
  const [loading, setLoading] = useState(false);
  
  const { user, logoutUser } = useAuth();
  const { onSuccess, onCancel } = route.params || {};

  useEffect(() => {
    checkBiometryAvailability();
  }, []);

  const checkBiometryAvailability = async () => {
    try {
      const available = await isFingerprintAvailable();
      setIsAvailable(available);
      
      if (available) {
        const type = await getBiometryType();
        setBiometryType(type);
      }
    } catch (error) {
      console.error('Error checking biometry availability:', error);
    }
  };

  const handleAuthenticate = async () => {
    if (!isAvailable) {
      Alert.alert('Not Available', `${biometryType} authentication is not available on this device.`);
      return;
    }
    
    try {
      setLoading(true);
      const success = await authenticateWithFingerprint();
      
      if (success) {
        // Call success callback if provided
        if (onSuccess) {
          onSuccess();
        } else {
          navigation.goBack();
        }
      } else {
        Alert.alert('Authentication Failed', 'Failed to authenticate with fingerprint. Please try again.');
      }
    } catch (error) {
      Alert.alert('Authentication Error', error.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigation.goBack();
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: logoutUser }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>{biometryType} Authentication</Title>
          
          <Paragraph style={styles.description}>
            Use your {biometryType.toLowerCase()} to authenticate and access your account.
          </Paragraph>
          
          {!isAvailable && (
            <Paragraph style={styles.warning}>
              {biometryType} authentication is not available on this device. Please use your PIN instead.
            </Paragraph>
          )}
          
          <CustomButton
            title={`Authenticate with ${biometryType}`}
            onPress={handleAuthenticate}
            disabled={!isAvailable || loading}
            loading={loading}
            style={styles.button}
          />
          
          <View style={styles.buttonContainer}>
            <CustomButton
              title="Cancel"
              onPress={handleCancel}
              disabled={loading}
              style={styles.button}
              mode="outlined"
            />
            
            <CustomButton
              title="Logout"
              onPress={handleLogout}
              disabled={loading}
              style={styles.button}
              mode="outlined"
            />
          </View>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
    justifyContent: 'center',
  },
  card: {
    marginVertical: 8,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#757575',
  },
  warning: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#f44336',
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  button: {
    marginVertical: 8,
  },
});

export default FingerprintAuthScreen;