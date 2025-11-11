import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, ActivityIndicator, Divider } from 'react-native-paper';
import { useAccounts } from '../hooks/useAccounts';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency, formatAccountNumber } from '../utils/format';
import CustomButton from '../components/CustomButton';

const DashboardScreen = ({ navigation }) => {
  const { accounts, loading, error, fetchAccounts } = useAccounts();
  const { user, logoutUser } = useAuth();

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: logoutUser }
      ]
    );
  };

  const handleViewAccountSummary = () => {
    navigation.navigate('AccountSummary');
  };

  const handleTransfer = () => {
    navigation.navigate('Transfer');
  };

  const handlePayBills = () => {
    navigation.navigate('Bills');
  };

  const handleCardManagement = () => {
    navigation.navigate('Card');
  };

  const handleViewTransactions = () => {
    navigation.navigate('Transactions');
  };

  const handleProfile = () => {
    navigation.navigate('Profile');
  };

  const handleLoanApplication = () => {
    navigation.navigate('LoanApplication');
  };

  const handleInvestment = () => {
    navigation.navigate('Investment');
  };

  const handleRateCalculator = () => {
    navigation.navigate('RateCalculator');
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Welcome, {user ? user.firstName : 'User'}!</Title>
          <Paragraph style={styles.subtitle}>
            Platinum Microfinance Bank
          </Paragraph>
        </Card.Content>
      </Card>

      {accounts.length > 0 && (
        <Card style={styles.accountsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Your Accounts</Title>
            {accounts.map((account) => (
              <View key={account.id} style={styles.accountItem}>
                <Paragraph style={styles.accountType}>{account.accountType}</Paragraph>
                <Paragraph style={styles.accountNumber}>
                  {formatAccountNumber(account.accountNumber)}
                </Paragraph>
                <Paragraph style={styles.accountBalance}>
                  {formatCurrency(account.balance)}
                </Paragraph>
              </View>
            ))}
            
            <CustomButton 
              title="View Account Summary" 
              onPress={handleViewAccountSummary} 
              style={styles.button}
            />
          </Card.Content>
        </Card>
      )}

      <Card style={styles.actionsCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Quick Actions</Title>
          
          <View style={styles.actionButtons}>
            <CustomButton 
              title="Transfer" 
              onPress={handleTransfer} 
              style={styles.actionButton}
              icon="swap-horizontal"
            />
            
            <CustomButton 
              title="Pay Bills" 
              onPress={handlePayBills} 
              style={styles.actionButton}
              icon="receipt"
            />
            
            <CustomButton 
              title="Cards" 
              onPress={handleCardManagement} 
              style={styles.actionButton}
              icon="credit-card"
            />
            
            <CustomButton 
              title="Transactions" 
              onPress={handleViewTransactions} 
              style={styles.actionButton}
              icon="format-list-bulleted"
            />
            
            <CustomButton 
              title="Apply for Loan" 
              onPress={handleLoanApplication} 
              style={styles.actionButton}
              icon="cash"
            />
            
            <CustomButton 
              title="Investments" 
              onPress={handleInvestment} 
              style={styles.actionButton}
              icon="chart-line"
            />
            
            <CustomButton 
              title="Rate Calculator" 
              onPress={handleRateCalculator} 
              style={styles.actionButton}
              icon="calculator"
            />
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.profileCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Profile</Title>
          <CustomButton 
            title="View Profile" 
            onPress={handleProfile} 
            style={styles.button}
            icon="account"
          />
          
          <CustomButton 
            title="Logout" 
            onPress={handleLogout} 
            style={styles.button}
            mode="outlined"
            icon="logout"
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
  accountsCard: {
    marginVertical: 8,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  accountItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  accountType: {
    fontWeight: 'bold',
  },
  accountNumber: {
    color: '#757575',
  },
  accountBalance: {
    fontWeight: 'bold',
    color: '#004d40',
  },
  actionsCard: {
    marginVertical: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    marginVertical: 4,
  },
  profileCard: {
    marginVertical: 8,
  },
  button: {
    marginVertical: 8,
  },
});

export default DashboardScreen;