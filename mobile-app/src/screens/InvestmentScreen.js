import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, TouchableRipple } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { formatCurrency } from '../utils/format';

const InvestmentScreen = ({ navigation }) => {
  const [selectedInvestment, setSelectedInvestment] = useState(null);

  const investmentProducts = [
    {
      id: 1,
      name: 'Fixed Deposit',
      description: 'Earn competitive interest on your savings with our fixed deposit products',
      minAmount: 50000,
      interestRate: '8.5%',
      tenor: '30 days to 12 months',
      risk: 'Low',
    },
    {
      id: 2,
      name: 'Treasury Bills',
      description: 'Government-backed investment with guaranteed returns',
      minAmount: 100000,
      interestRate: '9.2%',
      tenor: '91, 182, or 364 days',
      risk: 'Low',
    },
    {
      id: 3,
      name: 'Mutual Funds',
      description: 'Diversified investment portfolio managed by professionals',
      minAmount: 25000,
      interestRate: '10-15%',
      tenor: 'Flexible',
      risk: 'Medium',
    },
    {
      id: 4,
      name: 'Bonds',
      description: 'Corporate bonds with fixed interest payments',
      minAmount: 100000,
      interestRate: '11.5%',
      tenor: '1-5 years',
      risk: 'Medium',
    },
  ];

  const handleInvestmentSelect = (investment) => {
    setSelectedInvestment(investment);
  };

  const handleApply = () => {
    if (!selectedInvestment) {
      Alert.alert('Select Investment', 'Please select an investment product to apply.');
      return;
    }
    
    Alert.alert(
      'Apply for Investment',
      `Are you sure you want to apply for ${selectedInvestment.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Apply', 
          onPress: () => {
            Alert.alert(
              'Application Submitted',
              `Your application for ${selectedInvestment.name} has been submitted. Our team will contact you shortly.`,
              [{ text: 'OK' }]
            );
            setSelectedInvestment(null);
          }
        }
      ]
    );
  };

  const renderInvestmentCard = (investment) => (
    <TouchableRipple 
      key={investment.id}
      onPress={() => handleInvestmentSelect(investment)}
      style={[
        styles.investmentCard,
        selectedInvestment && selectedInvestment.id === investment.id && styles.selectedCard
      ]}
    >
      <Card>
        <Card.Content>
          <Title style={styles.investmentTitle}>{investment.name}</Title>
          <Paragraph style={styles.investmentDescription}>{investment.description}</Paragraph>
          
          <View style={styles.investmentDetails}>
            <View style={styles.detailRow}>
              <Paragraph style={styles.detailLabel}>Min. Amount:</Paragraph>
              <Paragraph style={styles.detailValue}>{formatCurrency(investment.minAmount)}</Paragraph>
            </View>
            
            <View style={styles.detailRow}>
              <Paragraph style={styles.detailLabel}>Interest Rate:</Paragraph>
              <Paragraph style={styles.detailValue}>{investment.interestRate}</Paragraph>
            </View>
            
            <View style={styles.detailRow}>
              <Paragraph style={styles.detailLabel}>Tenor:</Paragraph>
              <Paragraph style={styles.detailValue}>{investment.tenor}</Paragraph>
            </View>
            
            <View style={styles.detailRow}>
              <Paragraph style={styles.detailLabel}>Risk Level:</Paragraph>
              <Paragraph style={[styles.detailValue, styles[investment.risk.toLowerCase()]]}>
                {investment.risk}
              </Paragraph>
            </View>
          </View>
        </Card.Content>
      </Card>
    </TouchableRipple>
  );

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Investment Products</Title>
          <Paragraph style={styles.subtitle}>
            Grow your wealth with our range of investment products
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.infoCard}>
        <Card.Content>
          <Paragraph style={styles.infoText}>
            Platinum Microfinance Bank offers a variety of investment products to help you grow your wealth. 
            Our products are designed to meet different financial goals and risk appetites.
          </Paragraph>
        </Card.Content>
      </Card>

      {investmentProducts.map(renderInvestmentCard)}

      <CustomButton
        title="Apply for Selected Investment"
        onPress={handleApply}
        disabled={!selectedInvestment}
        style={styles.button}
      />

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
  infoCard: {
    marginVertical: 8,
  },
  infoText: {
    textAlign: 'center',
  },
  investmentCard: {
    marginVertical: 8,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#004d40',
  },
  investmentTitle: {
    marginBottom: 8,
  },
  investmentDescription: {
    color: '#757575',
    marginBottom: 16,
  },
  investmentDetails: {
    marginTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  detailLabel: {
    fontWeight: 'bold',
  },
  detailValue: {
    fontWeight: 'bold',
  },
  low: {
    color: '#4caf50',
  },
  medium: {
    color: '#ff9800',
  },
  high: {
    color: '#f44336',
  },
  button: {
    marginVertical: 8,
  },
});

export default InvestmentScreen;