import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Menu, Divider } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAccounts } from '../hooks/useAccounts';
import { validateAmount, validateRequired } from '../utils/validation';
import { formatCurrency } from '../utils/format';

const BillPaymentScreen = ({ navigation }) => {
  const [billType, setBillType] = useState('');
  const [billTypeMenuVisible, setBillTypeMenuVisible] = useState(false);
  const [meterNumber, setMeterNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState({});
  const { accounts, loading, payBill } = useAccounts();

  const primaryAccount = accounts.length > 0 ? accounts[0] : null;

  const billTypes = [
    { label: 'Electricity (PHED)', value: 'electricity_phed' },
    { label: 'Electricity (IKEDC)', value: 'electricity_ikedc' },
    { label: 'DSTV Subscription', value: 'dstv' },
    { label: 'GOTV Subscription', value: 'gotv' },
    { label: 'Water Bill', value: 'water' },
    { label: 'Internet Service', value: 'internet' },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(billType)) {
      newErrors.billType = 'Please select a bill type';
    }

    if (!validateRequired(meterNumber)) {
      newErrors.meterNumber = 'Meter/Account number is required';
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

  const handlePayBill = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const billData = {
        billType,
        meterNumber,
        amount: parseFloat(amount),
        accountId: primaryAccount?.id,
      };

      await payBill(billData);
      Alert.alert('Success', 'Bill payment completed successfully');
      navigation.navigate('Dashboard');
    } catch (error) {
      Alert.alert('Error', 'Bill payment failed. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Pay Bills</Title>
          
          {primaryAccount && (
            <Paragraph style={styles.balanceInfo}>
              Available Balance: {formatCurrency(primaryAccount.balance)}
            </Paragraph>
          )}

          <Menu
            visible={billTypeMenuVisible}
            onDismiss={() => setBillTypeMenuVisible(false)}
            anchor={
              <CustomInput
                label="Bill Type"
                value={billType ? billTypes.find(bt => bt.value === billType)?.label : ''}
                onFocus={() => setBillTypeMenuVisible(true)}
                editable={false}
                error={!!errors.billType}
                helperText={errors.billType}
              />
            }
          >
            {billTypes.map((type) => (
              <Menu.Item
                key={type.value}
                onPress={() => {
                  setBillType(type.value);
                  setBillTypeMenuVisible(false);
                }}
                title={type.label}
              />
            ))}
          </Menu>

          <CustomInput
            label="Meter/Account Number"
            value={meterNumber}
            onChangeText={setMeterNumber}
            keyboardType="numeric"
            error={!!errors.meterNumber}
            helperText={errors.meterNumber}
          />

          <CustomInput
            label="Amount (₦)"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            error={!!errors.amount}
            helperText={errors.amount}
          />

          <CustomButton
            mode="contained"
            onPress={handlePayBill}
            loading={loading}
            disabled={loading}
            style={styles.payButton}
          >
            Pay Bill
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
  payButton: {
    marginVertical: 16,
  },
});

export default BillPaymentScreen;