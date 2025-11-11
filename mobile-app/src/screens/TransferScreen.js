import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAccounts } from '../hooks/useAccounts';
import { validateAccountNumber, validateAmount, validateRequired } from '../utils/validation';
import { formatCurrency } from '../utils/format';

const TransferScreen = ({ navigation }) => {
  const [recipientAccount, setRecipientAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const { accounts, loading, error, transferFunds } = useAccounts();

  const primaryAccount = accounts.length > 0 ? accounts[0] : null;

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(recipientAccount)) {
      newErrors.recipientAccount = 'Recipient account is required';
    } else if (!validateAccountNumber(recipientAccount)) {
      newErrors.recipientAccount = 'Invalid account number format';
    }

    if (!validateRequired(amount)) {
      newErrors.amount = 'Amount is required';
    } else if (!validateAmount(amount)) {
      newErrors.amount = 'Invalid amount format';
    } else if (parseFloat(amount) > (primaryAccount?.balance || 0)) {
      newErrors.amount = 'Insufficient balance';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTransfer = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const transferData = {
        fromAccount: primaryAccount?.id,
        toAccount: recipientAccount,
        amount: parseFloat(amount),
        description,
      };

      await transferFunds(transferData);
      Alert.alert('Success', 'Transfer completed successfully');
      navigation.navigate('Dashboard');
    } catch (error) {
      Alert.alert('Error', 'Transfer failed. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Transfer Funds</Title>
          
          {primaryAccount && (
            <Paragraph style={styles.balanceInfo}>
              Available Balance: {formatCurrency(primaryAccount.balance)}
            </Paragraph>
          )}

          <CustomInput
            label="Recipient Account Number"
            value={recipientAccount}
            onChangeText={setRecipientAccount}
            keyboardType="numeric"
            error={!!errors.recipientAccount}
            helperText={errors.recipientAccount}
          />

          <CustomInput
            label="Amount (₦)"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            error={!!errors.amount}
            helperText={errors.amount}
          />

          <CustomInput
            label="Description (Optional)"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />

          <CustomButton
            mode="contained"
            onPress={handleTransfer}
            loading={loading}
            disabled={loading}
            style={styles.transferButton}
          >
            Transfer Funds
          </CustomButton>

          <CustomButton
            mode="outlined"
            onPress={() => navigation.navigate('Dashboard')}
          >
            Cancel
          </CustomButton>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  card: {
    padding: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
  },
  balanceInfo: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#666',
  },
  transferButton: {
    marginVertical: 16,
  },
});

export default TransferScreen;