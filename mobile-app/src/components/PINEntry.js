import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';

const PINEntry = ({ 
  onPINEntered, 
  title = 'Enter PIN', 
  subtitle = 'Please enter your 4-digit PIN', 
  maxLength = 4,
  error = null,
  clearError = null
}) => {
  const [pin, setPin] = useState('');

  const handleNumberPress = (number) => {
    if (pin.length < maxLength) {
      const newPin = pin + number;
      setPin(newPin);
      
      // Clear error when user starts entering PIN
      if (error && clearError) {
        clearError();
      }
      
      // If PIN is complete, notify parent
      if (newPin.length === maxLength) {
        setTimeout(() => {
          onPINEntered(newPin);
        }, 300);
      }
    }
  };

  const handleBackspace = () => {
    if (pin.length > 0) {
      setPin(pin.slice(0, -1));
    }
  };

  const handleClear = () => {
    setPin('');
  };

  return (
    <Card style={styles.container}>
      <Card.Content>
        <Title style={styles.title}>{title}</Title>
        <Paragraph style={styles.subtitle}>{subtitle}</Paragraph>
        
        {/* PIN Display */}
        <View style={styles.pinDisplay}>
          {[...Array(maxLength)].map((_, index) => (
            <View 
              key={index} 
              style={[
                styles.pinDot,
                index < pin.length ? styles.pinDotFilled : styles.pinDotEmpty
              ]} 
            />
          ))}
        </View>
        
        {/* Error Message */}
        {error ? (
          <Paragraph style={styles.errorText}>{error}</Paragraph>
        ) : null}
        
        {/* Number Pad */}
        <View style={styles.numberPad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
            <TouchableOpacity
              key={number}
              style={styles.numberButton}
              onPress={() => handleNumberPress(number.toString())}
            >
              <Text style={styles.numberText}>{number}</Text>
            </TouchableOpacity>
          ))}
          
          <TouchableOpacity
            style={styles.numberButton}
            onPress={handleClear}
          >
            <Text style={styles.numberText}>C</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.numberButton}
            onPress={() => handleNumberPress('0')}
          >
            <Text style={styles.numberText}>0</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.numberButton}
            onPress={handleBackspace}
          >
            <Text style={styles.numberText}>⌫</Text>
          </TouchableOpacity>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16,
    padding: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 24,
  },
  pinDisplay: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  pinDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginHorizontal: 8,
  },
  pinDotEmpty: {
    borderWidth: 2,
    borderColor: '#bdbdbd',
  },
  pinDotFilled: {
    backgroundColor: '#004d40',
  },
  errorText: {
    color: '#f44336',
    textAlign: 'center',
    marginBottom: 16,
  },
  numberPad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  numberButton: {
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  numberText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212121',
  },
});

export default PINEntry;