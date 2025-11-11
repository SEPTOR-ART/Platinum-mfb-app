import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { Provider as StoreProvider } from 'react-redux';
import { APP_THEME } from './config/theme';
import store from './store';
import AppNavigator from './navigation/AppNavigator';
import { AuthProvider } from './contexts/AuthContext';
import { SecurityProvider } from './contexts/SecurityContext';
import LockScreen from './screens/LockScreen';

const App = () => {
  return (
    <PaperProvider theme={APP_THEME}>
      <StoreProvider store={store}>
        <AuthProvider>
          <SecurityProvider>
            <LockScreen>
              <AppNavigator />
            </LockScreen>
          </SecurityProvider>
        </AuthProvider>
      </StoreProvider>
    </PaperProvider>
  );
};

export default App;