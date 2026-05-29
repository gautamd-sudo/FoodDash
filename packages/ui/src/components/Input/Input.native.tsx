import React from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  StyleSheet,
} from 'react-native';
import { Colors, Shapes } from '../../tokens';

// Text Input
export interface InputNativeProps {
  label?: string;
  error?: string;
  helperText?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  darkMode?: boolean;
}

export const Input: React.FC<InputNativeProps> = ({
  label,
  error,
  helperText,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  leadingIcon,
  trailingIcon,
  style,
  inputStyle,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;
  const hasError = !!error;

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text
          style={[
            styles.label,
            { color: hasError ? activeColors.error : activeColors.onSurfaceVariant },
          ]}
        >
          {label}
        </Text>
      )}
      <View
        style={[
          styles.wrapper,
          {
            borderColor: hasError ? activeColors.error : activeColors.outlineVariant,
            backgroundColor: activeColors.surfaceContainerLowest,
          },
        ]}
      >
        {leadingIcon && <View style={styles.iconLeft}>{leadingIcon}</View>}
        <TextInput
          style={[
            styles.input,
            { color: activeColors.onSurface },
            leadingIcon ? { paddingLeft: 40 } : {},
            trailingIcon ? { paddingRight: 40 } : {},
            inputStyle,
          ]}
          placeholder={placeholder}
          placeholderTextColor={activeColors.onSurfaceVariant}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
        />
        {trailingIcon && <View style={styles.iconRight}>{trailingIcon}</View>}
      </View>
      {(error || helperText) && (
        <Text
          style={[
            styles.infoText,
            { color: hasError ? activeColors.error : activeColors.onSurfaceVariant },
          ]}
        >
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

// Checkbox
export const Checkbox: React.FC<{
  label?: string;
  checked: boolean;
  onPress: () => void;
  disabled?: boolean;
  darkMode?: boolean;
}> = ({ label, checked, onPress, disabled, darkMode = false }) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;
  return (
    <TouchableOpacity
      style={[styles.checkboxContainer, disabled ? { opacity: 0.6 } : {}]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.checkboxBox,
          { borderColor: activeColors.outline },
          checked
            ? { backgroundColor: activeColors.primary, borderColor: activeColors.primary }
            : {},
        ]}
      >
        {checked && <Text style={styles.checkboxCheck}>✓</Text>}
      </View>
      {label && (
        <Text style={[styles.checkboxLabel, { color: activeColors.onSurface }]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

// RadioButton
export const RadioButton: React.FC<{
  label?: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  darkMode?: boolean;
}> = ({ label, selected, onPress, disabled, darkMode = false }) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;
  return (
    <TouchableOpacity
      style={[styles.checkboxContainer, disabled ? { opacity: 0.6 } : {}]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <View
        style={[
          styles.radioCircle,
          { borderColor: activeColors.outline },
          selected ? { borderColor: activeColors.primary } : {},
        ]}
      >
        {selected && <View style={[styles.radioDot, { backgroundColor: activeColors.primary }]} />}
      </View>
      {label && (
        <Text style={[styles.checkboxLabel, { color: activeColors.onSurface }]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: parseInt(Shapes.borderRadius.DEFAULT, 10),
    height: 48,
    position: 'relative',
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 14,
    fontSize: 16,
  },
  iconLeft: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  iconRight: {
    position: 'absolute',
    right: 12,
    zIndex: 1,
  },
  infoText: {
    fontSize: 12,
    marginTop: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCheck: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 16,
    marginLeft: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
