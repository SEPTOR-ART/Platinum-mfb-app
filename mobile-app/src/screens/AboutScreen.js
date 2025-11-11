import React from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import CustomButton from '../components/CustomButton';

const AboutScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../assets/bank-icon.png')} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Title style={styles.title}>Platinum Microfinance Bank</Title>
          <Paragraph style={styles.subtitle}>
            Your trusted financial partner
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.sectionCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>About Us</Title>
          <Paragraph style={styles.text}>
            Platinum Microfinance Bank is a leading microfinance institution dedicated to providing 
            accessible financial services to individuals and small businesses across Nigeria.
          </Paragraph>
          <Paragraph style={styles.text}>
            Founded with the mission to empower underserved communities, we offer a wide range of 
            banking services including savings accounts, loans, payment solutions, and investment products.
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.sectionCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Our Vision</Title>
          <Paragraph style={styles.text}>
            To be the most trusted and innovative microfinance bank in Nigeria, providing 
            sustainable financial solutions that empower our customers to achieve their goals.
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.sectionCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Our Mission</Title>
          <Paragraph style={styles.text}>
            To deliver accessible, affordable, and innovative financial services that promote 
            economic growth and financial inclusion in Nigeria.
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.sectionCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Core Values</Title>
          <Paragraph style={styles.listItem}>• Integrity: We conduct business with honesty and transparency</Paragraph>
          <Paragraph style={styles.listItem}>• Innovation: We embrace technology to improve our services</Paragraph>
          <Paragraph style={styles.listItem}>• Customer Focus: We put our customers at the center of everything we do</Paragraph>
          <Paragraph style={styles.listItem}>• Financial Inclusion: We strive to make banking accessible to all</Paragraph>
          <Paragraph style={styles.listItem}>• Excellence: We are committed to delivering the highest quality service</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.sectionCard}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Contact Information</Title>
          <Paragraph style={styles.contactInfo}>Head Office: 123 Banking Street, Lagos, Nigeria</Paragraph>
          <Paragraph style={styles.contactInfo}>Phone: 0800-PLATINUM (0800-752-8468)</Paragraph>
          <Paragraph style={styles.contactInfo}>Email: info@platinum-mfb.com</Paragraph>
          <Paragraph style={styles.contactInfo}>Website: www.platinum-mfb.com</Paragraph>
        </Card.Content>
      </Card>

      <CustomButton
        title="Back"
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
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  logo: {
    width: 80,
    height: 80,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#757575',
  },
  sectionCard: {
    marginVertical: 8,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  text: {
    marginBottom: 12,
    lineHeight: 20,
  },
  listItem: {
    marginBottom: 8,
    lineHeight: 20,
  },
  contactInfo: {
    marginBottom: 8,
  },
  button: {
    marginVertical: 8,
  },
});

export default AboutScreen;