import React, { useState, useRef } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import PINInput from '../components/PINInput';
import CustomButton from '../components/CustomButton';
import { savePIN, validatePIN } from '../utils/pin';
import { useAuth } from '../hooks/useAuth';

const PINSetupScreen = ({ navigation }) => {
  const [currentStep, setCurrentStep] = useState('enter'); // enter, confirm
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const pinInputRef = useRef(null);

  const { user } = useAuth();

  const handlePINChange = (newPin) => {
    setError('');
    if (currentStep === 'enter') {
      setPin(newPin);
    } else {
      setConfirmPin(newPin);
    }
  };

  const handlePINComplete = async (completedPin) => {
    if (currentStep === 'enter') {
      // Validate the PIN format
      const validation = validatePIN(completedPin);
      if (!validation.isValid) {
        setError(validation.errors[0] || 'Invalid PIN');
        setTimeout(() => {
          setPin('');
        }, 1000);
        return;
      }
      
      // Move to confirmation step
      setCurrentStep('confirm');
      setConfirmPin('');
    } else {
      // Check if PINs match
      if (pin !== completedPin) {
        setError('PINs do not match');
        setTimeout(() => {
          setConfirmPin('');
        }, 1000);
        return;
      }
      
      // Save the PIN
      try {
        setLoading(true);
        const success = await savePIN(completedPin);
        
        if (success) {
          Alert.alert(
            'Success', 
            'PIN has been set up successfully!',
            [{ text: 'OK', onPress: () => navigation.goBack() }]
          );
        } else {
          setError('Failed to save PIN. Please try again.');
        }
      } catch (err) {
        setError('An error occurred. Please try again.');
        console.error('Error saving PIN:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleReset = () => {
    setCurrentStep('enter');
    setPin('');
    setConfirmPin('');
    setError('');
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>
            {currentStep === 'enter' ? 'Set Your PIN' : 'Confirm Your PIN'}
          </Title>
          
          <Paragraph style={styles.description}>
            {currentStep === 'enter' 
              ? 'Enter a 4-digit PIN to secure your account' 
              : 'Re-enter your 4-digit PIN to confirm'}
          </Paragraph>
          
          <PINInput
            ref={pinInputRef}
            onPINChange={handlePINChange}
            onPINComplete={handlePINComplete}
            length={4}
            secure={true}
            error={!!error}
            editable={!loading}
            autoFocus={true}
          />
          
          {error ? (
            <Paragraph style={styles.errorText}>{error}</Paragraph>
          ) : null}
          
          <View style={styles.buttonContainer}>
            <CustomButton
              title="Reset"
              onPress={handleReset}
              disabled={loading}
              style={styles.button}
              mode="outlined"
            />
            
            <CustomButton
              title="Cancel"
              onPress={() => navigation.goBack()}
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
});

export default PINSetupScreen;