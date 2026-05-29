import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { Colors, Shapes } from '../../tokens';

export interface ButtonNativeProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  onPress?: () => void;
  darkMode?: boolean;
}

export const Button: React.FC<ButtonNativeProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  children,
  style,
  textStyle,
  onPress,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  const getPaddings = () => {
    if (size === 'sm') return { paddingVertical: 6, paddingHorizontal: 12, height: 32 };
    if (size === 'lg') return { paddingVertical: 14, paddingHorizontal: 28, height: 48 };
    return { paddingVertical: 10, paddingHorizontal: 20, height: 40 };
  };

  const getFontSize = () => {
    if (size === 'sm') return 14;
    if (size === 'lg') return 18;
    return 16;
  };

  const getVariantStyles = (): { button: ViewStyle; text: TextStyle } => {
    switch (variant) {
      case 'secondary':
        return {
          button: { backgroundColor: activeColors.surfaceContainerHigh },
          text: { color: activeColors.onSurface },
        };
      case 'outline':
        return {
          button: {
            backgroundColor: 'transparent',
            borderWidth: 1.5,
            borderColor: activeColors.outline,
          },
          text: { color: activeColors.primary },
        };
      case 'danger':
        return {
          button: { backgroundColor: activeColors.error },
          text: { color: '#ffffff' },
        };
      case 'ghost':
        return {
          button: { backgroundColor: 'transparent' },
          text: { color: activeColors.onSurfaceVariant },
        };
      case 'primary':
      default:
        return {
          button: { backgroundColor: activeColors.primaryContainer },
          text: { color: activeColors.onPrimaryContainer },
        };
    }
  };

  const currentStyles = getVariantStyles();

  const buttonStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: parseInt(Shapes.borderRadius.DEFAULT, 10),
    opacity: disabled || loading ? 0.6 : 1,
    ...getPaddings(),
    ...currentStyles.button,
    ...style,
  };

  const labelStyle: TextStyle = {
    fontSize: getFontSize(),
    fontWeight: '600',
    ...currentStyles.text,
    ...textStyle,
  };

  return (
    <TouchableOpacity
      style={buttonStyle}
      disabled={disabled || loading}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={labelStyle.color as string} size="small" />
      ) : (
        <>
          {leftIcon}
          <Text style={[labelStyle, leftIcon || rightIcon ? { marginHorizontal: 8 } : {}]}>
            {children}
          </Text>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};
