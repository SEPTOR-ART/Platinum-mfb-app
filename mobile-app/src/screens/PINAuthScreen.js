import React, { useState, useRef } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import PINInput from '../components/PINInput';
import CustomButton from '../components/CustomButton';
import { verifyPIN } from '../utils/pin';
import { useAuth } from '../hooks/useAuth';

const PINAuthScreen = ({ navigation, route }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const maxAttempts = 3;
  const pinInputRef = useRef(null);

  const { user, logoutUser } = useAuth();
  const { onSuccess, onCancel } = route.params || {};

  const handlePINComplete = async (completedPin) => {
    try {
      setLoading(true);
      
      // Verify the PIN
      const isValid = await verifyPIN(completedPin);
      
      if (isValid) {
        // Reset attempts on success
        setAttempts(0);
        
        // Call success callback if provided
        if (onSuccess) {
          onSuccess();
        } else {
          navigation.goBack();
        }
      } else {
        // Increment attempts
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        
        if (newAttempts >= maxAttempts) {
          // Too many failed attempts, logout user
          Alert.alert(
            'Too Many Attempts',
            'You have exceeded the maximum number of PIN attempts. You will be logged out for security.',
            [{ text: 'OK', onPress: logoutUser }]
          );
        } else {
          // Show error and reset PIN input
          setError(`Invalid PIN. ${maxAttempts - newAttempts} attempts remaining.`);
          setTimeout(() => {
            setPin('');
            setError('');
          }, 2000);
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Error verifying PIN:', err);
      setTimeout(() => {
        setPin('');
        setError('');
      }, 2000);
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
          <Title style={styles.title}>Enter Your PIN</Title>
          
          <Paragraph style={styles.description}>
            Please enter your 4-digit PIN to continue
          </Paragraph>
          
          <PINInput
            ref={pinInputRef}
            onPINChange={setPin}
            onPINComplete={handlePINComplete}
            length={4}
            secure={true}
            error={!!error}
            editable={!loading && attempts < maxAttempts}
            autoFocus={true}
          />
          
          {error ? (
            <Paragraph style={styles.errorText}>{error}</Paragraph>
          ) : null}
          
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
          
          <Paragraph style={styles.attemptsText}>
            Attempt {attempts + 1} of {maxAttempts}
          </Paragraph>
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
  errorText: {
    color: '#f44336',
    textAlign: 'center',
    marginVertical: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  button: {
    flex: 1,
    marginHorizontal: 8,
  },
  attemptsText: {
    textAlign: 'center',
    marginTop: 16,
    color: '#757575',
    fontSize: 12,
  },
});

export default PINAuthScreen;