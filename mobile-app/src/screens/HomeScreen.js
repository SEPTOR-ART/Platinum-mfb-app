import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import CustomButton from '../components/CustomButton';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Title style={styles.title}>Platinum Microfinance Bank</Title>
          <Paragraph style={styles.subtitle}>
            Your trusted financial partner
          </Paragraph>
          
          <View style={styles.logoContainer}>
            <Image 
              source={require('../assets/images/bank-logo.png')} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          
          <Paragraph style={styles.description}>
            Welcome to Platinum MFB, where your financial goals are our priority. 
            Experience seamless banking with our mobile app.
          </Paragraph>
          
          <CustomButton
            mode="contained"
            onPress={() => navigation.navigate('Login')}
            style={styles.button}
          >
            Sign In
          </CustomButton>
          
          <CustomButton
            mode="outlined"
            onPress={() => navigation.navigate('Register')}
            style={styles.button}
          >
            Create Account
          </CustomButton>
        </Card.Content>
      </Card>
      
      <View style={styles.featuresContainer}>
        <Card style={styles.featureCard}>
          <Card.Content>
            <Paragraph style={styles.featureTitle}>🔒 Secure</Paragraph>
            <Paragraph style={styles.featureText}>
              Bank-level security with biometric authentication
            </Paragraph>
          </Card.Content>
        </Card>
        
        <Card style={styles.featureCard}>
          <Card.Content>
            <Paragraph style={styles.featureTitle}>⚡ Fast</Paragraph>
            <Paragraph style={styles.featureText}>
              Instant transfers and bill payments
            </Paragraph>
          </Card.Content>
        </Card>
        
        <Card style={styles.featureCard}>
          <Card.Content>
            <Paragraph style={styles.featureTitle}>📱 Convenient</Paragraph>
            <Paragraph style={styles.featureText}>
              Manage your finances anytime, anywhere
            </Paragraph>
          </Card.Content>
        </Card>
      </View>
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
    marginBottom: 24,
  },
  cardContent: {
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 24,
  },
  logoContainer: {
    marginVertical: 24,
  },
  logo: {
    width: 100,
    height: 100,
  },
  description: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#333',
  },
  button: {
    width: '100%',
    marginVertical: 8,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '30%',
    marginBottom: 16,
    elevation: 2,
  },
  featureTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
  },
});

export default HomeScreen;