import React, { useState } from 'react';
import { View, StyleSheet, Alert, Switch, Linking } from 'react-native';
import { Card, Title, Paragraph, Divider, Button } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import { getCurrentAppState, subscribeToAppStateChanges } from '../utils/appState';
import { checkNetworkConnectivity, subscribeToNetworkChanges } from '../utils/network';

const SettingsScreen = ({ navigation }) => {
  const { logoutUser } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [networkState, setNetworkState] = useState({});
  const [appState, setAppState] = useState(getCurrentAppState());

  // Subscribe to network changes
  React.useEffect(() => {
    const unsubscribe = subscribeToNetworkChanges((state) => {
      setNetworkState(state);
    });
    
    return () => unsubscribe();
  }, []);

  // Subscribe to app state changes
  React.useEffect(() => {
    const unsubscribe = subscribeToAppStateChanges((state) => {
      setAppState(state);
    });
    
    return () => unsubscribe();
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

  const handleContactSupport = () => {
    Alert.alert(
      'Contact Support',
      'You can reach our support team at:\n\nEmail: support@platinum-mfb.com\nPhone: +234 123 456 7890',
      [
        { text: 'OK' },
        {
          text: 'Email',
          onPress: () => Linking.openURL('mailto:support@platinum-mfb.com')
        }
      ]
    );
  };

  const handlePrivacyPolicy = () => {
    Alert.alert('Privacy Policy', 'This will open the privacy policy in a browser.');
  };

  const handleTermsOfService = () => {
    Alert.alert('Terms of Service', 'This will open the terms of service in a browser.');
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Settings</Title>
          
          <View style={styles.section}>
            <Paragraph style={styles.sectionTitle}>Security</Paragraph>
            
            <View style={styles.settingItem}>
              <Paragraph>Biometric Authentication</Paragraph>
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
              />
            </View>
            
            <Divider style={styles.divider} />
            
            <View style={styles.settingItem}>
              <Paragraph>Change Password</Paragraph>
              <Button 
                mode="text" 
                onPress={() => Alert.alert('Change Password', 'This feature will be implemented in a future update.')}
              >
                Change
              </Button>
            </View>
          </View>
          
          <View style={styles.section}>
            <Paragraph style={styles.sectionTitle}>Notifications</Paragraph>
            
            <View style={styles.settingItem}>
              <Paragraph>Push Notifications</Paragraph>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            </View>
            
            <Divider style={styles.divider} />
            
            <View style={styles.settingItem}>
              <Paragraph>Email Notifications</Paragraph>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            </View>
          </View>
          
          <View style={styles.section}>
            <Paragraph style={styles.sectionTitle}>Appearance</Paragraph>
            
            <View style={styles.settingItem}>
              <Paragraph>Dark Mode</Paragraph>
              <Switch
                value={darkModeEnabled}
                onValueChange={setDarkModeEnabled}
              />
            </View>
          </View>
          
          <View style={styles.section}>
            <Paragraph style={styles.sectionTitle}>Support</Paragraph>
            
            <View style={styles.settingItem}>
              <Paragraph>Contact Support</Paragraph>
              <Button 
                mode="text" 
                onPress={handleContactSupport}
              >
                Contact
              </Button>
            </View>
            
            <Divider style={styles.divider} />
            
            <View style={styles.settingItem}>
              <Paragraph>Privacy Policy</Paragraph>
              <Button 
                mode="text" 
                onPress={handlePrivacyPolicy}
              >
                View
              </Button>
            </View>
            
            <Divider style={styles.divider} />
            
            <View style={styles.settingItem}>
              <Paragraph>Terms of Service</Paragraph>
              <Button 
                mode="text" 
                onPress={handleTermsOfService}
              >
                View
              </Button>
            </View>
          </View>
          
          <View style={styles.section}>
            <Paragraph style={styles.sectionTitle}>App Information</Paragraph>
            
            <View style={styles.infoItem}>
              <Paragraph>App State: {appState}</Paragraph>
            </View>
            
            <View style={styles.infoItem}>
              <Paragraph>Network: {networkState.isConnected ? 'Connected' : 'Disconnected'}</Paragraph>
            </View>
            
            <View style={styles.infoItem}>
              <Paragraph>Version: 1.0.0</Paragraph>
            </View>
          </View>
          
          <CustomButton
            mode="outlined"
            onPress={handleLogout}
            style={styles.logoutButton}
          >
            Logout
          </CustomButton>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    padding: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoItem: {
    marginBottom: 8,
  },
  divider: {
    marginVertical: 8,
  },
  logoutButton: {
    marginTop: 16,
    borderColor: '#c62828',
  },
});

export default SettingsScreen;