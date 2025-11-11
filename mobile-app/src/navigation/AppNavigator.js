import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { setNavigationRef } from '../utils/navigation';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DashboardScreen from '../screens/DashboardScreen';
import TransferScreen from '../screens/TransferScreen';
import BillPaymentScreen from '../screens/BillPaymentScreen';
import CardScreen from '../screens/CardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TransactionsScreen from '../screens/TransactionsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TransactionDetailsScreen from '../screens/TransactionDetailsScreen';
import PINSetupScreen from '../screens/PINSetupScreen';
import PINAuthScreen from '../screens/PINAuthScreen';
import FingerprintAuthScreen from '../screens/FingerprintAuthScreen';
import AccountSummaryScreen from '../screens/AccountSummaryScreen';
import LoanApplicationScreen from '../screens/LoanApplicationScreen';
import InvestmentScreen from '../screens/InvestmentScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';
import AboutScreen from '../screens/AboutScreen';
import RateCalculatorScreen from '../screens/RateCalculatorScreen';
import BranchLocatorScreen from '../screens/BranchLocatorScreen';
import ReportIssueScreen from '../screens/ReportIssueScreen';
import FAQScreen from '../screens/FAQScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Main tab navigator for authenticated users
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Transfer" component={TransferScreen} />
      <Tab.Screen name="Bills" component={BillPaymentScreen} />
      <Tab.Screen name="Card" component={CardScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Main stack navigator
const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      ref={setNavigationRef}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen name="Transactions" component={TransactionsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="TransactionDetails" component={TransactionDetailsScreen} />
      <Stack.Screen name="PINSetup" component={PINSetupScreen} />
      <Stack.Screen name="PINAuth" component={PINAuthScreen} />
      <Stack.Screen name="FingerprintAuth" component={FingerprintAuthScreen} />
      <Stack.Screen name="AccountSummary" component={AccountSummaryScreen} />
      <Stack.Screen name="LoanApplication" component={LoanApplicationScreen} />
      <Stack.Screen name="Investment" component={InvestmentScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="RateCalculator" component={RateCalculatorScreen} />
      <Stack.Screen name="BranchLocator" component={BranchLocatorScreen} />
      <Stack.Screen name="ReportIssue" component={ReportIssueScreen} />
      <Stack.Screen name="FAQ" component={FAQScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;