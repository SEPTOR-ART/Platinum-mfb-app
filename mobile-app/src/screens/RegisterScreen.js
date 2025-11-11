import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import { validateEmail, validateNigerianPhone, validatePassword, validateBVN, validateName } from '../utils/validation';

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bvn: '',
    password: '',
    confirmPassword: '',
  });
  
  const [errors, setErrors] = useState({});
  const { registerUser, loading } = useAuth();

  const validateForm = () => {
    const newErrors = {};

    // First name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (!validateName(formData.firstName)) {
      newErrors.firstName = 'Invalid name format';
    }

    // Last name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (!validateName(formData.lastName)) {
      newErrors.lastName = 'Invalid name format';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validateNigerianPhone(formData.phone)) {
      newErrors.phone = 'Invalid Nigerian phone number';
    }

    // BVN validation
    if (!formData.bvn.trim()) {
      newErrors.bvn = 'BVN is required';
    } else if (!validateBVN(formData.bvn)) {
      newErrors.bvn = 'BVN must be 11 digits';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else {
      const passwordValidation = validatePassword(formData.password);
      if (!passwordValidation.isValid) {
        newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character';
      }
    }

    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const userData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        bvn: formData.bvn.trim(),
        password: formData.password,
      };

      await registerUser(userData);
      Alert.alert(
        'Registration Successful', 
        'Please check your email and phone for verification codes.',
        [
          { 
            text: 'OK', 
            onPress: () => navigation.navigate('Login') 
          }
        ]
      );
    } catch (error) {
      // Error is handled in the hook
    }
  };

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: ''
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Create Account</Title>
          <Paragraph style={styles.subtitle}>
            Join Platinum Microfinance Bank today
          </Paragraph>

          <CustomInput
            label="First Name"
            value={formData.firstName}
            onChangeText={(value) => handleChange('firstName', value)}
            error={!!errors.firstName}
            helperText={errors.firstName}
          />

          <CustomInput
            label="Last Name"
            value={formData.lastName}
            onChangeText={(value) => handleChange('lastName', value)}
            error={!!errors.lastName}
            helperText={errors.lastName}
          />

          <CustomInput
            label="Email Address"
            value={formData.email}
            onChangeText={(value) => handleChange('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            error={!!errors.email}
            helperText={errors.email}
          />

          <CustomInput
            label="Phone Number"
            value={formData.phone}
            onChangeText={(value) => handleChange('phone', value)}
            keyboardType="phone-pad"
            error={!!errors.phone}
            helperText={errors.phone}
          />

          <CustomInput
            label="BVN (Bank Verification Number)"
            value={formData.bvn}
            onChangeText={(value) => handleChange('bvn', value)}
            keyboardType="numeric"
            error={!!errors.bvn}
            helperText={errors.bvn}
          />

          <CustomInput
            label="Password"
            value={formData.password}
            onChangeText={(value) => handleChange('password', value)}
            secureTextEntry
            error={!!errors.password}
            helperText={errors.password}
          />

          <CustomInput
            label="Confirm Password"
            value={formData.confirmPassword}
            onChangeText={(value) => handleChange('confirmPassword', value)}
            secureTextEntry
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
          />

          <CustomButton
            mode="contained"
            onPress={handleRegister}
            loading={loading}
            disabled={loading}
            style={styles.registerButton}
          >
            Create Account
          </CustomButton>

          <CustomButton
            mode="text"
            onPress={() => navigation.navigate('Login')}
          >
            Already have an account? Sign In
          </CustomButton>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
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
  registerButton: {
    marginVertical: 16,
  },
});

export default RegisterScreen;