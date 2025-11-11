import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, RadioButton } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { validateAmount, validateRequired } from '../utils/validation';
import { formatCurrency } from '../utils/format';

const RateCalculatorScreen = ({ navigation }) => {
  const [calculationType, setCalculationType] = useState('loan');
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenor, setTenor] = useState('');
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  const calculationTypes = [
    { label: 'Loan Repayment', value: 'loan' },
    { label: 'Savings Interest', value: 'savings' },
    { label: 'Investment Return', value: 'investment' },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(principal)) {
      newErrors.principal = 'Principal amount is required';
    } else if (!validateAmount(principal)) {
      newErrors.principal = 'Please enter a valid amount';
    }

    if (!validateRequired(rate)) {
      newErrors.rate = 'Interest rate is required';
    } else if (isNaN(parseFloat(rate)) || parseFloat(rate) <= 0) {
      newErrors.rate = 'Please enter a valid interest rate';
    }

    if (!validateRequired(tenor)) {
      newErrors.tenor = 'Tenor is required';
    } else if (isNaN(parseInt(tenor)) || parseInt(tenor) <= 0) {
      newErrors.tenor = 'Please enter a valid tenor';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateLoanRepayment = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12; // Monthly interest rate
    const n = parseInt(tenor); // Months

    // Monthly payment formula: M = P[r(1+r)^n]/[(1+r)^n-1]
    const monthlyPayment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalRepayment = monthlyPayment * n;
    const totalInterest = totalRepayment - p;

    return {
      monthlyPayment: monthlyPayment.toFixed(2),
      totalRepayment: totalRepayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    };
  };

  const calculateSavingsInterest = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100; // Annual interest rate
    const t = parseInt(tenor) / 12; // Years

    // Simple interest: A = P(1 + rt)
    const finalAmount = p * (1 + r * t);
    const interestEarned = finalAmount - p;

    return {
      finalAmount: finalAmount.toFixed(2),
      interestEarned: interestEarned.toFixed(2),
    };
  };

  const calculateInvestmentReturn = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100; // Annual return rate
    const t = parseInt(tenor) / 12; // Years

    // Compound interest: A = P(1 + r)^t
    const finalAmount = p * Math.pow(1 + r, t);
    const returnEarned = finalAmount - p;

    return {
      finalAmount: finalAmount.toFixed(2),
      returnEarned: returnEarned.toFixed(2),
    };
  };

  const handleCalculate = () => {
    if (!validateForm()) return;

    try {
      let calculationResult;

      switch (calculationType) {
        case 'loan':
          calculationResult = calculateLoanRepayment();
          setResult({
            type: 'Loan Repayment',
            ...calculationResult,
          });
          break;
        case 'savings':
          calculationResult = calculateSavingsInterest();
          setResult({
            type: 'Savings Interest',
            ...calculationResult,
          });
          break;
        case 'investment':
          calculationResult = calculateInvestmentReturn();
          setResult({
            type: 'Investment Return',
            ...calculationResult,
          });
          break;
        default:
          Alert.alert('Error', 'Invalid calculation type');
          return;
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to calculate. Please check your inputs.');
    }
  };

  const handleReset = () => {
    setPrincipal('');
    setRate('');
    setTenor('');
    setResult(null);
    setErrors({});
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Rate Calculator</Title>
          <Paragraph style={styles.subtitle}>
            Calculate loan repayments, savings interest, and investment returns
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.section}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Calculation Type</Title>
          <RadioButton.Group onValueChange={setCalculationType} value={calculationType}>
            {calculationTypes.map((type) => (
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
          <Title style={styles.sectionTitle}>Input Parameters</Title>
          
          <CustomInput
            label="Principal Amount (₦)"
            value={principal}
            onChangeText={setPrincipal}
            error={errors.principal}
            keyboardType="numeric"
            style={styles.input}
          />
          
          <CustomInput
            label="Interest Rate (%)"
            value={rate}
            onChangeText={setRate}
            error={errors.rate}
            keyboardType="numeric"
            style={styles.input}
          />
          
          <CustomInput
            label={calculationType === 'loan' ? "Tenor (Months)" : "Tenor (Months)"}
            value={tenor}
            onChangeText={setTenor}
            error={errors.tenor}
            keyboardType="numeric"
            style={styles.input}
          />
        </Card.Content>
      </Card>

      <View style={styles.buttonContainer}>
        <CustomButton
          title="Calculate"
          onPress={handleCalculate}
          style={styles.button}
        />
        
        <CustomButton
          title="Reset"
          onPress={handleReset}
          mode="outlined"
          style={styles.button}
        />
      </View>

      {result && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <Title style={styles.resultTitle}>Calculation Result</Title>
            
            {result.type === 'Loan Repayment' && (
              <>
                <View style={styles.resultRow}>
                  <Paragraph style={styles.resultLabel}>Monthly Payment:</Paragraph>
                  <Paragraph style={styles.resultValue}>{formatCurrency(result.monthlyPayment)}</Paragraph>
                </View>
                
                <View style={styles.resultRow}>
                  <Paragraph style={styles.resultLabel}>Total Repayment:</Paragraph>
                  <Paragraph style={styles.resultValue}>{formatCurrency(result.totalRepayment)}</Paragraph>
                </View>
                
                <View style={styles.resultRow}>
                  <Paragraph style={styles.resultLabel}>Total Interest:</Paragraph>
                  <Paragraph style={styles.resultValue}>{formatCurrency(result.totalInterest)}</Paragraph>
                </View>
              </>
            )}
            
            {result.type === 'Savings Interest' && (
              <>
                <View style={styles.resultRow}>
                  <Paragraph style={styles.resultLabel}>Final Amount:</Paragraph>
                  <Paragraph style={styles.resultValue}>{formatCurrency(result.finalAmount)}</Paragraph>
                </View>
                
                <View style={styles.resultRow}>
                  <Paragraph style={styles.resultLabel}>Interest Earned:</Paragraph>
                  <Paragraph style={styles.resultValue}>{formatCurrency(result.interestEarned)}</Paragraph>
                </View>
              </>
            )}
            
            {result.type === 'Investment Return' && (
              <>
                <View style={styles.resultRow}>
                  <Paragraph style={styles.resultLabel}>Final Amount:</Paragraph>
                  <Paragraph style={styles.resultValue}>{formatCurrency(result.finalAmount)}</Paragraph>
                </View>
                
                <View style={styles.resultRow}>
                  <Paragraph style={styles.resultLabel}>Return Earned:</Paragraph>
                  <Paragraph style={styles.resultValue}>{formatCurrency(result.returnEarned)}</Paragraph>
                </View>
              </>
            )}
          </Card.Content>
        </Card>
      )}

      <CustomButton
        title="Back to Dashboard"
        onPress={() => navigation.goBack()}
        mode="outlined"
        style={styles.button}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  headerCard: {
    marginVertical: 8,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#757575',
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
  input: {
    marginVertical: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
  resultCard: {
    marginVertical: 8,
  },
  resultTitle: {
    textAlign: 'center',
    marginBottom: 16,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  resultLabel: {
    fontWeight: 'bold',
  },
  resultValue: {
    fontWeight: 'bold',
    color: '#004d40',
  },
});

export default RateCalculatorScreen;