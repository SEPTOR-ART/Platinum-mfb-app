import React from 'react';
import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

const CustomButton = ({ 
  mode = 'contained', 
  children, 
  style, 
  loading = false, 
  disabled = false, 
  onPress, 
  ...props 
}) => {
  return (
    <Button
      mode={mode}
      style={[styles.button, style]}
      loading={loading}
      disabled={disabled || loading}
      onPress={onPress}
      {...props}
    >
      {children}
    </Button>
  );
};

const styles = StyleSheet.create({
  button: {
    marginVertical: 8,
    borderRadius: 4,
  },
});

export default CustomButton;