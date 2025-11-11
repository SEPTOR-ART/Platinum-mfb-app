import { DefaultTheme } from 'react-native-paper';

export const APP_THEME = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#004d40',
    accent: '#4db6ac',
    background: '#f5f5f5',
    surface: '#ffffff',
    text: '#212121',
    placeholder: '#757575',
    disabled: '#bdbdbd',
    error: '#f44336',
    success: '#4caf50',
    warning: '#ff9800',
    info: '#2196f3',
  },
  roundness: 4,
  fonts: {
    regular: {
      fontFamily: 'Roboto-Regular',
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: 'Roboto-Medium',
      fontWeight: 'normal',
    },
    light: {
      fontFamily: 'Roboto-Light',
      fontWeight: 'normal',
    },
    thin: {
      fontFamily: 'Roboto-Thin',
      fontWeight: 'normal',
    },
  },
};

export const CUSTOM_COLORS = {
  primaryDark: '#00251a',
  primaryLight: '#39796b',
  accentDark: '#00867d',
  accentLight: '#82e9de',
  backgroundDark: '#e0e0e0',
  surfaceDark: '#eeeeee',
};

export const SPACING = {
  tiny: 4,
  small: 8,
  medium: 16,
  large: 24,
  extraLarge: 32,
};

export const BORDER_RADIUS = {
  small: 4,
  medium: 8,
  large: 16,
  circle: 50,
};