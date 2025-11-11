import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Divider } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { formatCurrency, formatDate, formatTransactionRef } from '../utils/format';

const TransactionDetailsScreen = ({ route, navigation }) => {
  const { transaction } = route.params || {};

  if (!transaction) {
    return (
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>Transaction Not Found</Title>
            <Paragraph>The transaction details could not be loaded.</Paragraph>
            <CustomButton 
              title="Go Back" 
              onPress={() => navigation.goBack()} 
              style={styles.button}
            />
          </Card.Content>
        </Card>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Transaction Details</Title>
          
          <Divider style={styles.divider} />
          
          <View style={styles.detailRow}>
            <Paragraph style={styles.label}>Reference:</Paragraph>
            <Paragraph style={styles.value}>{formatTransactionRef(transaction.reference)}</Paragraph>
          </View>
          
          <View style={styles.detailRow}>
            <Paragraph style={styles.label}>Date:</Paragraph>
            <Paragraph style={styles.value}>{formatDate(transaction.date)}</Paragraph>
          </View>
          
          <View style={styles.detailRow}>
            <Paragraph style={styles.label}>Type:</Paragraph>
            <Paragraph style={[styles.value, styles.type]}>{transaction.type}</Paragraph>
          </View>
          
          <View style={styles.detailRow}>
            <Paragraph style={styles.label}>Description:</Paragraph>
            <Paragraph style={styles.value}>{transaction.description}</Paragraph>
          </View>
          
          <View style={styles.detailRow}>
            <Paragraph style={styles.label}>Amount:</Paragraph>
            <Paragraph style={[styles.value, styles.amount, transaction.amount < 0 ? styles.negative : styles.positive]}>
              {formatCurrency(transaction.amount)}
            </Paragraph>
          </View>
          
          <View style={styles.detailRow}>
            <Paragraph style={styles.label}>Balance:</Paragraph>
            <Paragraph style={styles.value}>{formatCurrency(transaction.balance)}</Paragraph>
          </View>
          
          {transaction.recipient && (
            <>
              <Divider style={styles.divider} />
              <Title style={styles.subtitle}>Recipient</Title>
              
              <View style={styles.detailRow}>
                <Paragraph style={styles.label}>Name:</Paragraph>
                <Paragraph style={styles.value}>{transaction.recipient.name}</Paragraph>
              </View>
              
              <View style={styles.detailRow}>
                <Paragraph style={styles.label}>Account:</Paragraph>
                <Paragraph style={styles.value}>{transaction.recipient.account}</Paragraph>
              </View>
            </>
          )}
          
          {transaction.sender && (
            <>
              <Divider style={styles.divider} />
              <Title style={styles.subtitle}>Sender</Title>
              
              <View style={styles.detailRow}>
                <Paragraph style={styles.label}>Name:</Paragraph>
                <Paragraph style={styles.value}>{transaction.sender.name}</Paragraph>
              </View>
              
              <View style={styles.detailRow}>
                <Paragraph style={styles.label}>Account:</Paragraph>
                <Paragraph style={styles.value}>{transaction.sender.account}</Paragraph>
              </View>
            </>
          )}
        </Card.Content>
      </Card>
      
      <CustomButton 
        title="Close" 
        onPress={() => navigation.goBack()} 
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
  card: {
    marginVertical: 8,
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  divider: {
    marginVertical: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  label: {
    fontWeight: 'bold',
    flex: 1,
  },
  value: {
    flex: 1,
    textAlign: 'right',
  },
  type: {
    textTransform: 'capitalize',
  },
  amount: {
    fontWeight: 'bold',
  },
  positive: {
    color: '#4caf50',
  },
  negative: {
    color: '#f44336',
  },
  button: {
    marginVertical: 16,
  },
});

export default TransactionDetailsScreen;