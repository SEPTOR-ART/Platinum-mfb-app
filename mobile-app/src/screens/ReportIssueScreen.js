import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, TextInput } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { validateRequired, validateEmail } from '../utils/validation';
import { useAuth } from '../hooks/useAuth';

const ReportIssueScreen = ({ navigation }) => {
  const [issueType, setIssueType] = useState('technical');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { user } = useAuth();

  const issueTypes = [
    { label: 'Technical Issue', value: 'technical' },
    { label: 'Account Issue', value: 'account' },
    { label: 'Transaction Issue', value: 'transaction' },
    { label: 'General Inquiry', value: 'general' },
  ];

  // Pre-fill email if user is logged in
  React.useEffect(() => {
    if (user && user.email) {
      setEmail(user.email);
    }
  }, [user]);

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(subject)) {
      newErrors.subject = 'Subject is required';
    }

    if (!validateRequired(description)) {
      newErrors.description = 'Description is required';
    }

    if (!validateRequired(email)) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      
      // In a real app, this would call an API to submit the issue
      console.log('Issue reported:', {
        issueType,
        subject,
        description,
        email,
        userId: user ? user.id : null
      });
      
      Alert.alert(
        'Issue Reported',
        'Thank you for reporting this issue. Our support team will review and contact you shortly.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to submit issue report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubject('');
    setDescription('');
    setErrors({});
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Report an Issue</Title>
          <Paragraph style={styles.subtitle}>
            Help us improve our services by reporting any issues you encounter
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.section}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Issue Details</Title>
          
          <View style={styles.issueTypeContainer}>
            <Paragraph style={styles.label}>Issue Type</Paragraph>
            {issueTypes.map((type) => (
              <CustomButton
                key={type.value}
                title={type.label}
                onPress={() => setIssueType(type.value)}
                mode={issueType === type.value ? 'contained' : 'outlined'}
                style={styles.issueTypeButton}
              />
            ))}
          </View>
          
          <CustomInput
            label="Subject"
            value={subject}
            onChangeText={setSubject}
            error={errors.subject}
            style={styles.input}
          />
          
          <CustomInput
            label="Description"
            value={description}
            onChangeText={setDescription}
            error={errors.description}
            multiline
            numberOfLines={4}
            style={styles.textArea}
          />
        </Card.Content>
      </Card>

      <Card style={styles.section}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Contact Information</Title>
          
          <CustomInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </Card.Content>
      </Card>

      <View style={styles.buttonContainer}>
        <CustomButton
          title="Submit Report"
          onPress={handleSubmit}
          loading={loading}
          disabled={loading}
          style={styles.button}
        />
        
        <CustomButton
          title="Reset"
          onPress={handleReset}
          mode="outlined"
          style={styles.button}
        />
      </View>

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
  section: {
    marginVertical: 8,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  issueTypeContainer: {
    marginVertical: 16,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  issueTypeButton: {
    marginVertical: 4,
  },
  input: {
    marginVertical: 8,
  },
  textArea: {
    marginVertical: 8,
    minHeight: 100,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default ReportIssueScreen;