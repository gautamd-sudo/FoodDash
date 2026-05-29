import React from 'react';
import { Text, TextStyle } from 'react-native';
import { Colors, Typography as TyTokens } from '../../tokens';

export interface TypographyNativeProps {
  variant:
    | 'headline-xl'
    | 'headline-lg'
    | 'headline-lg-mobile'
    | 'headline-md'
    | 'headline-sm'
    | 'body-lg'
    | 'body-md'
    | 'body-sm'
    | 'label-md'
    | 'label-sm'
    | 'button-lg';
  children: React.ReactNode;
  style?: TextStyle;
  darkMode?: boolean;
}

export const Typography: React.FC<TypographyNativeProps> = ({
  variant,
  children,
  style,
  darkMode = false,
}) => {
  const getWeight = () => {
    if (variant.startsWith('headline') || variant === 'button-lg') return 'bold';
    if (variant.startsWith('label')) return '600';
    return 'normal';
  };

  const getFontSize = (): number => {
    return parseInt(TyTokens.sizes[variant].replace('px', ''), 10);
  };

  const getLineHeight = (): number => {
    return parseInt(TyTokens.lineHeights[variant].replace('px', ''), 10);
  };

  const activeColors = darkMode ? Colors.dark : Colors.light;

  const defaultStyle: TextStyle = {
    fontFamily: 'System', // Uses System font, but can map to Inter in Expo config
    fontSize: getFontSize(),
    lineHeight: getLineHeight(),
    fontWeight: getWeight() as TextStyle['fontWeight'],
    color: activeColors.onSurface,
  };

  return <Text style={[defaultStyle, style]}>{children}</Text>;
};

export const H1: React.FC<Omit<TypographyNativeProps, 'variant'>> = (props) => (
  <Typography variant="headline-lg-mobile" {...props} />
);
export const H2: React.FC<Omit<TypographyNativeProps, 'variant'>> = (props) => (
  <Typography variant="headline-sm" {...props} />
);
export const H3: React.FC<Omit<TypographyNativeProps, 'variant'>> = (props) => (
  <Typography variant="label-md" {...props} />
);
export const Body: React.FC<Omit<TypographyNativeProps, 'variant'>> = (props) => (
  <Typography variant="body-md" {...props} />
);
export const Label: React.FC<Omit<TypographyNativeProps, 'variant'>> = (props) => (
  <Typography variant="label-sm" {...props} />
);
export const Caption: React.FC<Omit<TypographyNativeProps, 'variant'>> = (props) => (
  <Typography variant="body-sm" style={{ color: Colors.light.onSurfaceVariant }} {...props} />
);
