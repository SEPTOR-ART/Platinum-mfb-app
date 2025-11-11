import React from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import { Card, Title, Paragraph, TouchableRipple } from 'react-native-paper';
import CustomButton from '../components/CustomButton';

const HelpSupportScreen = ({ navigation }) => {
  const supportOptions = [
    {
      id: 1,
      title: 'FAQs',
      description: 'Find answers to commonly asked questions',
      icon: 'help-circle',
      action: () => navigation.navigate('FAQ'),
    },
    {
      id: 2,
      title: 'Contact Us',
      description: 'Get in touch with our customer support team',
      icon: 'phone',
      action: () => Linking.openURL('tel:0800PLATINUM'),
    },
    {
      id: 3,
      title: 'Email Support',
      description: 'Send us an email for assistance',
      icon: 'email',
      action: () => Linking.openURL('mailto:support@platinum-mfb.com'),
    },
    {
      id: 4,
      title: 'Branch Locator',
      description: 'Find the nearest branch to you',
      icon: 'map-marker',
      action: () => navigation.navigate('BranchLocator'),
    },
    {
      id: 5,
      title: 'Report Issue',
      description: 'Report a technical issue or problem',
      icon: 'bug',
      action: () => navigation.navigate('ReportIssue'),
    },
    {
      id: 6,
      title: 'About',
      description: 'Learn more about Platinum Microfinance Bank',
      icon: 'information',
      action: () => navigation.navigate('About'),
    },
  ];

  const renderSupportOption = (option) => (
    <TouchableRipple key={option.id} onPress={option.action} style={styles.optionCard}>
      <Card>
        <Card.Content style={styles.optionContent}>
          <Title style={styles.optionTitle}>{option.title}</Title>
          <Paragraph style={styles.optionDescription}>{option.description}</Paragraph>
        </Card.Content>
      </Card>
    </TouchableRipple>
  );

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Help & Support</Title>
          <Paragraph style={styles.subtitle}>
            How can we help you today?
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.infoCard}>
        <Card.Content>
          <Paragraph style={styles.infoText}>
            Our customer support team is available 24/7 to assist you with any questions or issues you may have.
          </Paragraph>
        </Card.Content>
      </Card>

      {supportOptions.map(renderSupportOption)}

      <Card style={styles.emergencyCard}>
        <Card.Content>
          <Title style={styles.emergencyTitle}>Emergency Contact</Title>
          <Paragraph style={styles.emergencyText}>
            For urgent matters, please call our 24/7 helpline:
          </Paragraph>
          <CustomButton
            title="0800-PLATINUM (0800-752-8468)"
            onPress={() => Linking.openURL('tel:0800PLATINUM')}
            mode="outlined"
            style={styles.emergencyButton}
          />
        </Card.Content>
      </Card>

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
  optionCard: {
    marginVertical: 4,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionTitle: {
    fontSize: 18,
  },
  optionDescription: {
    color: '#757575',
  },
  emergencyCard: {
    marginVertical: 8,
  },
  emergencyTitle: {
    textAlign: 'center',
    marginBottom: 16,
  },
  emergencyText: {
    textAlign: 'center',
    marginBottom: 16,
  },
  emergencyButton: {
    marginVertical: 8,
  },
  button: {
    marginVertical: 8,
  },
});

export default HelpSupportScreen;