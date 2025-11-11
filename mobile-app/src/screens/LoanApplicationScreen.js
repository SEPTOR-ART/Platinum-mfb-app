import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, TextInput, RadioButton } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { validateAmount, validateRequired, validateNigerianPhone } from '../utils/validation';
import { formatCurrency } from '../utils/format';

const LoanApplicationScreen = ({ navigation }) => {
  const [loanType, setLoanType] = useState('personal');
  const [amount, setAmount] = useState('');
  const [tenor, setTenor] = useState('6');
  const [purpose, setPurpose] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const loanTypes = [
    { label: 'Personal Loan', value: 'personal' },
    { label: 'Business Loan', value: 'business' },
    { label: 'Salary Loan', value: 'salary' },
    { label: 'Emergency Loan', value: 'emergency' },
  ];

  const tenorOptions = [
    { label: '3 months', value: '3' },
    { label: '6 months', value: '6' },
    { label: '12 months', value: '12' },
    { label: '18 months', value: '18' },
    { label: '24 months', value: '24' },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(amount)) {
      newErrors.amount = 'Loan amount is required';
    } else if (!validateAmount(amount)) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!validateRequired(purpose)) {
      newErrors.purpose = 'Loan purpose is required';
    }

    if (!validateRequired(phoneNumber)) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!validateNigerianPhone(phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid Nigerian phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      // In a real app, this would call the loan application API
      console.log('Loan application submitted:', {
        loanType,
        amount,
        tenor,
        purpose,
        phoneNumber
      });
      
      Alert.alert(
        'Application Submitted',
        'Your loan application has been submitted successfully. Our team will review and contact you shortly.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to submit loan application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = () => {
    if (!amount) {
      Alert.alert('Amount Required', 'Please enter a loan amount to calculate.');
      return;
    }
    
    const principal = parseFloat(amount);
    if (isNaN(principal)) {
      Alert.alert('Invalid Amount', 'Please enter a valid loan amount.');
      return;
    }
    
    // Simple interest calculation for demo purposes
    const interestRate = 0.05; // 5% monthly interest
    const months = parseInt(tenor);
    const interest = principal * interestRate * months;
    const totalRepayment = principal + interest;
    const monthlyPayment = totalRepayment / months;
    
    Alert.alert(
      'Loan Calculation',
      `Principal: ${formatCurrency(principal)}\n` +
      `Interest: ${formatCurrency(interest)}\n` +
      `Total Repayment: ${formatCurrency(totalRepayment)}\n` +
      `Monthly Payment: ${formatCurrency(monthlyPayment)}`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Loan Application</Title>
          <Paragraph style={styles.subtitle}>
            Apply for a loan with Platinum Microfinance Bank
          </Paragraph>
          
          <Card style={styles.section}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Loan Type</Title>
              <RadioButton.Group onValueChange={setLoanType} value={loanType}>
                {loanTypes.map((type) => (
                  <View key={type.value} style={styles.radioItem}>
                    <RadioButton.Item 
                      label={type.label} 
                      value={type.value} 
                      style={styles.radioItem}
                    />
                  </View>
                ))}
              </RadioButton.Group>
            </Card.Content>
          </Card>
          
          <Card style={styles.section}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Loan Details</Title>
              
              <CustomInput
                label="Loan Amount (₦)"
                value={amount}
                onChangeText={setAmount}
                error={errors.amount}
                keyboardType="numeric"
                style={styles.input}
              />
              
              <CustomInput
                label="Loan Purpose"
                value={purpose}
                onChangeText={setPurpose}
                error={errors.purpose}
                style={styles.input}
              />
              
              <View style={styles.tenorContainer}>
                <Paragraph style={styles.label}>Repayment Tenor</Paragraph>
                <RadioButton.Group onValueChange={setTenor} value={tenor}>
                  {tenorOptions.map((option) => (
                    <View key={option.value} style={styles.radioItem}>
                      <RadioButton.Item 
                        label={option.label} 
                        value={option.value} 
                        style={styles.radioItem}
                      />
                    </View>
                  ))}
                </RadioButton.Group>
              </View>
              
              <CustomButton
                title="Calculate Repayment"
                onPress={handleCalculate}
                mode="outlined"
                style={styles.calculateButton}
              />
            </Card.Content>
          </Card>
          
          <Card style={styles.section}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Contact Information</Title>
              
              <CustomInput
                label="Phone Number"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                error={errors.phoneNumber}
                keyboardType="phone-pad"
                style={styles.input}
              />
            </Card.Content>
          </Card>
          
          <CustomButton
            title="Submit Application"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            style={styles.button}
          />
          
          <CustomButton
            title="Back to Dashboard"
            onPress={() => navigation.goBack()}
            mode="outlined"
            style={styles.button}
          />
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    marginVertical: 8,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#757575',
    marginBottom: 16,
  },
  section: {
    marginVertical: 8,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  radioItem: {
    marginVertical: 4,
  },
  tenorContainer: {
    marginVertical: 16,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    marginVertical: 8,
  },
  calculateButton: {
    marginVertical: 16,
  },
  button: {
    marginVertical: 8,
  },
});

export default LoanApplicationScreen;