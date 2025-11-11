import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, ActivityIndicator, Divider } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { useAccounts } from '../hooks/useAccounts';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency, formatAccountNumber } from '../utils/format';

const AccountSummaryScreen = ({ navigation, route }) => {
  const { accountId } = route.params || {};
  const [selectedAccount, setSelectedAccount] = useState(null);
  const { accounts, loading, error, fetchAccounts } = useAccounts();
  const { user } = useAuth();

  useEffect(() => {
    fetchAccounts();
  }, []);

  useEffect(() => {
    if (accounts.length > 0) {
      if (accountId) {
        const account = accounts.find(acc => acc.id === accountId);
        setSelectedAccount(account || accounts[0]);
      } else {
        setSelectedAccount(accounts[0]);
      }
    }
  }, [accounts, accountId]);

  const handleAccountChange = (account) => {
    setSelectedAccount(account);
  };

  const handleViewTransactions = () => {
    if (selectedAccount) {
      navigation.navigate('Transactions', { accountId: selectedAccount.id });
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Card style={styles.errorCard}>
          <Card.Content>
            <Title>Error</Title>
            <Paragraph>{error}</Paragraph>
            <CustomButton 
              title="Retry" 
              onPress={fetchAccounts} 
              style={styles.button}
            />
          </Card.Content>
        </Card>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Account Summary</Title>
          <Paragraph style={styles.subtitle}>
            {user ? `${user.firstName} ${user.lastName}` : 'Account Holder'}
          </Paragraph>
        </Card.Content>
      </Card>

      {accounts.length > 1 && (
        <Card style={styles.accountSelectorCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Select Account</Title>
            <View style={styles.accountButtons}>
              {accounts.map((account) => (
                <CustomButton
                  key={account.id}
                  title={account.accountType}
                  onPress={() => handleAccountChange(account)}
                  mode={selectedAccount && selectedAccount.id === account.id ? 'contained' : 'outlined'}
                  style={styles.accountButton}
                />
              ))}
            </View>
          </Card.Content>
        </Card>
      )}

      {selectedAccount && (
        <>
          <Card style={styles.accountCard}>
            <Card.Content>
              <Title style={styles.accountTitle}>{selectedAccount.accountType}</Title>
              <Paragraph style={styles.accountNumber}>
                {formatAccountNumber(selectedAccount.accountNumber)}
              </Paragraph>
              
              <Divider style={styles.divider} />
              
              <View style={styles.balanceContainer}>
                <Paragraph style={styles.balanceLabel}>Available Balance</Paragraph>
                <Paragraph style={styles.balanceAmount}>
                  {formatCurrency(selectedAccount.balance)}
                </Paragraph>
              </View>
              
              {selectedAccount.pendingBalance !== undefined && (
                <View style={styles.balanceContainer}>
                  <Paragraph style={styles.balanceLabel}>Pending Balance</Paragraph>
                  <Paragraph style={styles.pendingBalanceAmount}>
                    {formatCurrency(selectedAccount.pendingBalance)}
                  </Paragraph>
                </View>
              )}
            </Card.Content>
          </Card>

          <Card style={styles.detailsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Account Details</Title>
              
              <View style={styles.detailRow}>
                <Paragraph style={styles.label}>Account Status:</Paragraph>
                <Paragraph style={[styles.value, selectedAccount.status === 'active' ? styles.active : styles.inactive]}>
                  {selectedAccount.status}
                </Paragraph>
              </View>
              
              <View style={styles.detailRow}>
                <Paragraph style={styles.label}>Date Opened:</Paragraph>
                <Paragraph style={styles.value}>{selectedAccount.dateOpened}</Paragraph>
              </View>
              
              <View style={styles.detailRow}>
                <Paragraph style={styles.label}>Account Officer:</Paragraph>
                <Paragraph style={styles.value}>{selectedAccount.accountOfficer || 'N/A'}</Paragraph>
              </View>
              
              {selectedAccount.branch && (
                <View style={styles.detailRow}>
                  <Paragraph style={styles.label}>Branch:</Paragraph>
                  <Paragraph style={styles.value}>{selectedAccount.branch}</Paragraph>
                </View>
              )}
            </Card.Content>
          </Card>

          <CustomButton 
            title="View Transactions" 
            onPress={handleViewTransactions} 
            style={styles.button}
          />
        </>
      )}

      {accounts.length === 0 && (
        <Card style={styles.emptyCard}>
          <Card.Content>
            <Paragraph>No accounts found</Paragraph>
          </Card.Content>
        </Card>
      )}

      <CustomButton 
        title="Back to Dashboard" 
        onPress={() => navigation.goBack()} 
        style={styles.button}
        mode="outlined"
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
  subtitle: {
    textAlign: 'center',
    color: '#757575',
  },
  accountSelectorCard: {
    marginVertical: 8,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  accountButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  accountButton: {
    margin: 4,
  },
  accountCard: {
    marginVertical: 8,
  },
  accountTitle: {
    textAlign: 'center',
  },
  accountNumber: {
    textAlign: 'center',
    color: '#757575',
    marginVertical: 8,
  },
  divider: {
    marginVertical: 16,
  },
  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  balanceLabel: {
    fontWeight: 'bold',
  },
  balanceAmount: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#004d40',
  },
  pendingBalanceAmount: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#ff9800',
  },
  detailsCard: {
    marginVertical: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  label: {
    fontWeight: 'bold',
  },
  value: {
    textTransform: 'capitalize',
  },
  active: {
    color: '#4caf50',
  },
  inactive: {
    color: '#f44336',
  },
  errorCard: {
    margin: 16,
  },
  emptyCard: {
    marginVertical: 8,
    padding: 16,
    alignItems: 'center',
  },
  button: {
    marginVertical: 8,
  },
});

export default AccountSummaryScreen;