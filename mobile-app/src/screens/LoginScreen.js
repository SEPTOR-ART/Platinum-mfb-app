import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, Image } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validateRequired } from '../utils/validation';
import { isFingerprintAvailable, getBiometryType } from '../utils/fingerprint';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [biometryAvailable, setBiometryAvailable] = useState(false);
  const [biometryType, setBiometryType] = useState('Biometric');
  
  const { loginUser, loading } = useAuth();

  useEffect(() => {
    checkBiometryAvailability();
  }, []);

  const checkBiometryAvailability = async () => {
    try {
      const available = await isFingerprintAvailable();
      setBiometryAvailable(available);
      
      if (available) {
        const type = await getBiometryType();
        setBiometryType(type);
      }
    } catch (error) {
      console.error('Error checking biometry availability:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(email)) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!validateRequired(password)) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      await loginUser({ email, password });
    } catch (error) {
      Alert.alert('Login Failed', error.message || 'Invalid credentials');
    }
  };

  const handleBiometricLogin = () => {
    if (!biometryAvailable) {
      Alert.alert('Not Available', `${biometryType} authentication is not available on this device.`);
      return;
    }
    
    navigation.navigate('FingerprintAuth', {
      onSuccess: () => {
        // In a real app, you would authenticate the user here
        Alert.alert('Success', 'Biometric authentication successful!');
        navigation.navigate('MainTabs');
      }
    });
  };

  const handleRegister = () => {
    navigation.navigate('Register');
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'This feature will be implemented in a future update.');
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../assets/bank-icon.png')} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          
          <Title style={styles.title}>Login to Your Account</Title>
          
          <CustomInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
          
          <CustomInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            secureTextEntry
            style={styles.input}
          />
          
          <CustomButton
            title="Login"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={styles.button}
          />
          
          <CustomButton
            title="Forgot Password?"
            onPress={handleForgotPassword}
            mode="text"
            style={styles.textButton}
          />
          
          {biometryAvailable && (
            <CustomButton
              title={`Login with ${biometryType}`}
              onPress={handleBiometricLogin}
              mode="outlined"
              style={styles.button}
            />
          )}
          
          <CustomButton
            title="Don't have an account? Register"
            onPress={handleRegister}
            mode="text"
            style={styles.textButton}
          />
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
  logoContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  logo: {
    width: 80,
    height: 80,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
  },
  input: {
    marginVertical: 8,
  },
  button: {
    marginVertical: 8,
  },
  textButton: {
    marginVertical: 4,
  },
});

export default LoginScreen;