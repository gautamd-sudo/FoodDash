import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { getStatusColorMap, getStatusLabel } from '@fooddash/shared';
import { Shapes } from '../../tokens';

export interface BadgeNativeProps {
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  children: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Badge: React.FC<BadgeNativeProps> = ({
  backgroundColor = '#e8e8ea',
  textColor = '#1a1c1e',
  borderColor = 'transparent',
  children,
  style,
  textStyle,
}) => {
  const containerStyle: ViewStyle = {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: parseInt(Shapes.borderRadius.full, 10),
    backgroundColor,
    borderWidth: borderColor !== 'transparent' ? 1 : 0,
    borderColor: borderColor !== 'transparent' ? borderColor : undefined,
    ...style,
  };

  const labelStyle: TextStyle = {
    fontSize: 12,
    fontWeight: '500',
    color: textColor,
    lineHeight: 14,
    ...textStyle,
  };

  return (
    <View style={containerStyle}>
      <Text style={labelStyle}>{children}</Text>
    </View>
  );
};

export interface StatusBadgeNativeProps {
  status: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const StatusBadge: React.FC<StatusBadgeNativeProps> = ({ status, style, textStyle }) => {
  const colors = getStatusColorMap(status);
  const label = getStatusLabel(status);

  return (
    <Badge
      backgroundColor={colors.bg}
      textColor={colors.text}
      borderColor={colors.border}
      style={style}
      textStyle={textStyle}
    >
      {label}
    </Badge>
  );
};
