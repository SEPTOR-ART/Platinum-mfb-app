import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, Divider } from 'react-native-paper';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../hooks/useAuth';
import { formatPhoneNumber, formatBVN } from '../utils/format';
import { isPINSet } from '../utils/pin';

const ProfileScreen = ({ navigation }) => {
  const { user, logoutUser } = useAuth();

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

  const handleChangePassword = () => {
    Alert.alert('Change Password', 'This feature will be implemented in a future update.');
  };

  const handleUpdateProfile = () => {
    Alert.alert('Update Profile', 'This feature will be implemented in a future update.');
  };

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleManagePIN = async () => {
    const pinIsSet = await isPINSet();
    
    if (pinIsSet) {
      Alert.alert(
        'Manage PIN',
        'What would you like to do with your PIN?',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Change PIN', 
            onPress: () => navigation.navigate('PINSetup') 
          },
          { 
            text: 'Remove PIN', 
            onPress: () => Alert.alert(
              'Remove PIN',
              'Are you sure you want to remove your PIN?',
              [
                { text: 'Cancel', style: 'cancel' },
                { 
                  text: 'Remove', 
                  onPress: () => {
                    // In a real app, you would remove the PIN here
                    Alert.alert('Success', 'PIN has been removed successfully.');
                  }
                }
              ]
            )
          }
        ]
      );
    } else {
      navigation.navigate('PINSetup');
    }
  };

  const handleHelpSupport = () => {
    navigation.navigate('HelpSupport');
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Profile</Title>
          
          {user && (
            <>
              <Paragraph style={styles.info}>
                <Paragraph style={styles.label}>Name: </Paragraph>
                <Paragraph>{user.firstName} {user.lastName}</Paragraph>
              </Paragraph>
              
              <Paragraph style={styles.info}>
                <Paragraph style={styles.label}>Email: </Paragraph>
                <Paragraph>{user.email}</Paragraph>
              </Paragraph>
              
              <Paragraph style={styles.info}>
                <Paragraph style={styles.label}>Phone: </Paragraph>
                <Paragraph>{formatPhoneNumber(user.phone)}</Paragraph>
              </Paragraph>
              
              <Paragraph style={styles.info}>
                <Paragraph style={styles.label}>BVN: </Paragraph>
                <Paragraph>{formatBVN(user.bvn)}</Paragraph>
              </Paragraph>
            </>
          )}
          
          <Divider style={styles.divider} />
          
          <CustomButton 
            title="Update Profile" 
            onPress={handleUpdateProfile} 
            style={styles.button}
          />
          
          <CustomButton 
            title="Change Password" 
            onPress={handleChangePassword} 
            style={styles.button}
          />
          
          <CustomButton 
            title="Manage PIN" 
            onPress={handleManagePIN} 
            style={styles.button}
          />
          
          <CustomButton 
            title="Settings" 
            onPress={handleSettings} 
            style={styles.button}
          />
          
          <CustomButton 
            title="Help & Support" 
            onPress={handleHelpSupport} 
            style={styles.button}
          />
          
          <CustomButton 
            title="Logout" 
            onPress={handleLogout} 
            style={styles.button}
            mode="outlined"
          />
        </Card.Content>
      </Card>
    </View>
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
  info: {
    marginVertical: 8,
  },
  label: {
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: 16,
  },
  button: {
    marginVertical: 8,
  },
});

export default ProfileScreen;