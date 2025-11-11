import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import { Card, Title, Paragraph, TouchableRipple } from 'react-native-paper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { validateRequired } from '../utils/validation';

const BranchLocatorScreen = ({ navigation }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBranches, setFilteredBranches] = useState([]);
  const [showAll, setShowAll] = useState(false);

  // Sample branch data - in a real app, this would come from an API
  const branches = [
    {
      id: 1,
      name: 'Head Office',
      address: '123 Banking Street, Victoria Island, Lagos',
      phone: '0800-PLATINUM',
      hours: 'Monday-Friday: 9:00 AM - 4:00 PM',
      services: ['All Services', 'Loans', 'Savings', 'Investments'],
    },
    {
      id: 2,
      name: 'Lagos Main Branch',
      address: '456 Commercial Avenue, Ikeja, Lagos',
      phone: '01-2345678',
      hours: 'Monday-Friday: 9:00 AM - 4:00 PM, Saturday: 9:00 AM - 12:00 PM',
      services: ['Loans', 'Savings', 'Payments'],
    },
    {
      id: 3,
      name: 'Abuja Branch',
      address: '789 Federal Capital Road, Garki, Abuja',
      phone: '09-1234567',
      hours: 'Monday-Friday: 9:00 AM - 4:00 PM',
      services: ['Loans', 'Savings', 'Investments'],
    },
    {
      id: 4,
      name: 'Port Harcourt Branch',
      address: '321 Rivers State Boulevard, Choba, Port Harcourt',
      phone: '084-1234567',
      hours: 'Monday-Friday: 9:00 AM - 4:00 PM',
      services: ['Loans', 'Savings'],
    },
    {
      id: 5,
      name: 'Kano Branch',
      address: '654 Northern City Road, Kano',
      phone: '09-8765432',
      hours: 'Monday-Friday: 9:00 AM - 4:00 PM',
      services: ['Loans', 'Savings'],
    },
    {
      id: 6,
      name: 'Ibadan Branch',
      address: '987 Western Region Street, Ibadan',
      phone: '02-3456789',
      hours: 'Monday-Friday: 9:00 AM - 4:00 PM',
      services: ['Loans', 'Savings'],
    },
  ];

  const handleSearch = () => {
    if (!validateRequired(searchTerm)) {
      setFilteredBranches(showAll ? branches : branches.slice(0, 3));
      return;
    }

    const filtered = branches.filter(branch => 
      branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    setFilteredBranches(filtered);
  };

  const handleCallBranch = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleShowAll = () => {
    setShowAll(true);
    setFilteredBranches(branches);
  };

  const handleReset = () => {
    setSearchTerm('');
    setShowAll(false);
    setFilteredBranches(branches.slice(0, 3));
  };

  // Initialize with first 3 branches
  React.useEffect(() => {
    setFilteredBranches(branches.slice(0, 3));
  }, []);

  const renderBranchCard = (branch) => (
    <TouchableRipple key={branch.id} style={styles.branchCard}>
      <Card>
        <Card.Content>
          <Title style={styles.branchTitle}>{branch.name}</Title>
          <Paragraph style={styles.branchAddress}>{branch.address}</Paragraph>
          <Paragraph style={styles.branchHours}>{branch.hours}</Paragraph>
          
          <View style={styles.branchServices}>
            <Paragraph style={styles.servicesLabel}>Services:</Paragraph>
            <View style={styles.servicesContainer}>
              {branch.services.map((service, index) => (
                <View key={index} style={styles.serviceTag}>
                  <Paragraph style={styles.serviceText}>{service}</Paragraph>
                </View>
              ))}
            </View>
          </View>
          
          <CustomButton
            title={`Call ${branch.phone}`}
            onPress={() => handleCallBranch(branch.phone)}
            mode="outlined"
            style={styles.callButton}
            icon="phone"
          />
        </Card.Content>
      </Card>
    </TouchableRipple>
  );

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title style={styles.title}>Branch Locator</Title>
          <Paragraph style={styles.subtitle}>
            Find the nearest Platinum Microfinance Bank branch
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.searchCard}>
        <Card.Content>
          <CustomInput
            label="Search by location or branch name"
            value={searchTerm}
            onChangeText={setSearchTerm}
            style={styles.input}
          />
          
          <View style={styles.searchButtons}>
            <CustomButton
              title="Search"
              onPress={handleSearch}
              style={styles.searchButton}
            />
            
            <CustomButton
              title="Reset"
              onPress={handleReset}
              mode="outlined"
              style={styles.searchButton}
            />
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.infoCard}>
        <Card.Content>
          <Paragraph style={styles.infoText}>
            Platinum Microfinance Bank has branches across Nigeria to serve you better. 
            Visit any of our branches for personalized banking services.
          </Paragraph>
        </Card.Content>
      </Card>

      {filteredBranches.map(renderBranchCard)}

      {!showAll && filteredBranches.length < branches.length && (
        <CustomButton
          title="Show All Branches"
          onPress={handleShowAll}
          mode="outlined"
          style={styles.showAllButton}
        />
      )}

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
  searchCard: {
    marginVertical: 8,
  },
  input: {
    marginVertical: 8,
  },
  searchButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  searchButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  infoCard: {
    marginVertical: 8,
  },
  infoText: {
    textAlign: 'center',
  },
  branchCard: {
    marginVertical: 4,
  },
  branchTitle: {
    marginBottom: 8,
  },
  branchAddress: {
    color: '#757575',
    marginBottom: 4,
  },
  branchHours: {
    marginBottom: 8,
  },
  branchServices: {
    marginVertical: 8,
  },
  servicesLabel: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  serviceTag: {
    backgroundColor: '#e0e0e0',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    margin: 4,
  },
  serviceText: {
    fontSize: 12,
  },
  callButton: {
    marginVertical: 8,
  },
  showAllButton: {
    marginVertical: 8,
  },
  button: {
    marginVertical: 8,
  },
});

export default BranchLocatorScreen;