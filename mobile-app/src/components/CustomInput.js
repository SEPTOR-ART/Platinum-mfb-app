import React from 'react';
import { StyleSheet } from 'react-native';
import { TextInput } from 'react-native-paper';

const CustomInput = ({ 
  label, 
  value, 
  onChangeText, 
  style, 
  keyboardType = 'default', 
  secureTextEntry = false, 
  placeholder,
  ...props 
}) => {
  return (
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      style={[styles.input, style]}
      keyboardType={keyboardType}
      secureTextEntry={secureTextEntry}
      placeholder={placeholder}
      mode="outlined"
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    marginBottom: 16,
  },
});

export default CustomInput;