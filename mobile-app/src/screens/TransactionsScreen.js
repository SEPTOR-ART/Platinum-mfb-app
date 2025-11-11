import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Card, Title, Paragraph, ActivityIndicator, Divider, TouchableRipple } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { useAccounts } from '../hooks/useAccounts';
import { formatCurrency, formatDate, formatTransactionRef } from '../utils/format';

const TransactionsScreen = ({ route, navigation }) => {
  const { accountId } = route.params || {};
  const [transactions, setTransactions] = useState([]);
  const { accounts, loading, error, fetchTransactions } = useAccounts();

  const primaryAccount = accounts.length > 0 ? accounts[0] : null;
  const targetAccountId = accountId || primaryAccount?.id;

  useEffect(() => {
    if (targetAccountId) {
      loadTransactions(targetAccountId);
    }
  }, [targetAccountId]);

  const loadTransactions = async (id) => {
    try {
      const transactionsData = await fetchTransactions(id);
      setTransactions(Array.isArray(transactionsData) ? transactionsData : []);
    } catch (error) {
      Alert.alert('Error', 'Failed to load transactions');
    }
  };

  const renderTransaction = ({ item }) => (
    <TouchableRipple onPress={() => navigation.navigate('TransactionDetails', { transaction: item })}>
      <Card style={styles.transactionCard}>
        <Card.Content>
          <View style={styles.transactionHeader}>
            <Paragraph style={styles.transactionType}>{item.type}</Paragraph>
            <Paragraph style={[styles.transactionAmount, item.amount < 0 ? styles.negative : styles.positive]}>
              {formatCurrency(item.amount)}
            </Paragraph>
          </View>
          <Paragraph style={styles.transactionDescription}>{item.description}</Paragraph>
          <View style={styles.transactionFooter}>
            <Paragraph style={styles.transactionDate}>{formatDate(item.date)}</Paragraph>
            <Paragraph style={styles.transactionRef}>{formatTransactionRef(item.reference)}</Paragraph>
          </View>
        </Card.Content>
      </Card>
    </TouchableRipple>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Transactions</Title>
          <Paragraph style={styles.accountInfo}>
            {primaryAccount ? `Account: ${primaryAccount.accountNumber}` : 'No account selected'}
          </Paragraph>
        </Card.Content>
      </Card>

      {transactions.length > 0 ? (
        <FlatList
          data={transactions}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id.toString()}
          style={styles.transactionsList}
        />
      ) : (
        <Card style={styles.emptyCard}>
          <Card.Content>
            <Paragraph>No transactions found</Paragraph>
          </Card.Content>
        </Card>
      )}

      <CustomButton 
        title="Back to Dashboard" 
        onPress={() => navigation.goBack()} 
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCard: {
    marginVertical: 8,
  },
  title: {
    textAlign: 'center',
  },
  accountInfo: {
    textAlign: 'center',
    marginTop: 8,
  },
  transactionsList: {
    flex: 1,
  },
  transactionCard: {
    marginVertical: 4,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  transactionType: {
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  transactionAmount: {
    fontWeight: 'bold',
  },
  positive: {
    color: '#4caf50',
  },
  negative: {
    color: '#f44336',
  },
  transactionDescription: {
    marginBottom: 8,
  },
  transactionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionDate: {
    fontSize: 12,
    color: '#757575',
  },
  transactionRef: {
    fontSize: 12,
    color: '#757575',
  },
  emptyCard: {
    marginVertical: 8,
    padding: 16,
    alignItems: 'center',
  },
  button: {
    marginVertical: 16,
  },
});

export default TransactionsScreen;