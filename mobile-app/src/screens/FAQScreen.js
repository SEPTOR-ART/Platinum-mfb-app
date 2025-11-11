import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, TouchableRipple } from 'react-native-paper';
import CustomButton from '../components/CustomButton';

const FAQScreen = ({ navigation }) => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'How do I reset my password?',
      answer: 'To reset your password, go to the login screen and tap on "Forgot Password". Enter your email address and follow the instructions sent to your email.',
    },
    {
      id: 2,
      question: 'What are the requirements to open an account?',
      answer: 'To open an account, you need a valid means of identification (such as a driver\'s license or passport), proof of address, and your Bank Verification Number (BVN).',
    },
    {
      id: 3,
      question: 'How long does it take to process a loan application?',
      answer: 'Loan applications are typically processed within 24-48 hours. You will receive a notification via email or SMS once a decision has been made.',
    },
    {
      id: 4,
      question: 'Are there any fees for using the mobile app?',
      answer: 'The Platinum Mobile app is free to download and use. However, standard data charges from your mobile network provider may apply.',
    },
    {
      id: 5,
      question: 'How secure is my information on the app?',
      answer: 'We use bank-level security measures including encryption, secure authentication, and regular security audits to protect your information. Your data is stored securely and never shared with third parties without your consent.',
    },
    {
      id: 6,
      question: 'Can I use the app on multiple devices?',
      answer: 'Yes, you can use the app on multiple devices. However, for security reasons, we recommend that you only use the app on devices you trust.',
    },
    {
      id: 7,
      question: 'What should I do if I lose my phone?',
      answer: 'If you lose your phone, immediately contact our customer support team to temporarily block your account. You can also use the "Find My Device" feature if available on your phone to locate or remotely wipe your device.',
    },
    {
      id: 8,
      question: 'How do I update my personal information?',
      answer: 'To update your personal information, log in to the app, go to your profile, and select "Update Profile". You can also visit any of our branches for assistance.',
    },
  ];

  const toggleFAQ = (id) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const renderFAQ = (faq) => (
    <TouchableRipple key={faq.id} onPress={() => toggleFAQ(faq.id)} style={styles.faqCard}>
      <Card>
        <Card.Content>
          <Title style={styles.question}>{faq.question}</Title>
          {expandedFAQ === faq.id && (
            <Paragraph style={styles.answer}>{faq.answer}</Paragraph>
          )}
        </Card.Content>
      </Card>
    </TouchableRipple>
  );

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Frequently Asked Questions</Title>
          <Paragraph style={styles.subtitle}>
            Find answers to common questions about our services
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.infoCard}>
        <Card.Content>
          <Paragraph style={styles.infoText}>
            Browse through our frequently asked questions to find quick answers to common queries. 
            If you can't find what you're looking for, please contact our support team.
          </Paragraph>
        </Card.Content>
      </Card>

      {faqs.map(renderFAQ)}

      <CustomButton
        title="Contact Support"
        onPress={() => navigation.navigate('HelpSupport')}
        style={styles.button}
      />

      <CustomButton
        title="Back to Help & Support"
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
  faqCard: {
    marginVertical: 4,
  },
  question: {
    fontSize: 16,
    marginBottom: 8,
  },
  answer: {
    color: '#757575',
    lineHeight: 20,
  },
  button: {
    marginVertical: 8,
  },
});

export default FAQScreen;