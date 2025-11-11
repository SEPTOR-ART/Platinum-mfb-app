import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Animated } from 'react-native';
import { TextInput } from 'react-native-paper';

const PINInput = ({ 
  onPINComplete, 
  onPINChange, 
  length = 4, 
  secure = true, 
  error = false,
  editable = true,
  autoFocus = false
}) => {
  const [pin, setPin] = useState('');
  const [focused, setFocused] = useState(false);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus && editable) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [autoFocus, editable]);

  useEffect(() => {
    if (onPINChange) {
      onPINChange(pin);
    }
    
    if (pin.length === length && onPINComplete) {
      onPINComplete(pin);
    }
  }, [pin, length, onPINComplete, onPINChange]);

  const handleKeyPress = (key) => {
    if (!editable) return;
    
    if (key === 'backspace') {
      setPin(prev => prev.slice(0, -1));
    } else if (pin.length < length) {
      setPin(prev => prev + key);
    }
  };

  const clearPIN = () => {
    setPin('');
  };

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const renderDots = () => {
    return Array.from({ length }).map((_, index) => (
      <View 
        key={index} 
        style={[
          styles.dot,
          index < pin.length ? styles.filledDot : styles.emptyDot,
          error && styles.errorDot
        ]} 
      />
    ));
  };

  const renderKeypad = () => {
    const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'backspace'];
    
    return (
      <View style={styles.keypad}>
        {numbers.map((number, index) => (
          <TouchableOpacity
            key={index}
            style={styles.key}
            onPress={() => handleKeyPress(number)}
            disabled={!editable || (number === '' && index === 9)}
          >
            {index === 11 ? (
              <Text style={styles.backspace}>⌫</Text>
            ) : (
              <Text style={styles.keyText}>{number}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.dotsContainer,
          { transform: [{ translateX: shakeAnimation }] },
          error && styles.errorContainer
        ]}
      >
        {renderDots()}
      </Animated.View>
      
      <TextInput
        ref={inputRef}
        value={pin}
        onChangeText={setPin}
        maxLength={length}
        keyboardType="numeric"
        secureTextEntry={secure}
        style={styles.hiddenInput}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        editable={editable}
        autoFocus={autoFocus}
      />
      
      {renderKeypad()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
    padding: 10,
  },
  errorContainer: {
    borderColor: '#f44336',
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginHorizontal: 10,
    borderWidth: 2,
  },
  emptyDot: {
    borderColor: '#757575',
  },
  filledDot: {
    backgroundColor: '#004d40',
    borderColor: '#004d40',
  },
  errorDot: {
    borderColor: '#f44336',
  },
  hiddenInput: {
    width: 1,
    height: 1,
    opacity: 0,
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '80%',
  },
  key: {
    width: '33.33%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontSize: 24,
    color: '#212121',
  },
  backspace: {
    fontSize: 24,
    color: '#f44336',
  },
});

export default PINInput;