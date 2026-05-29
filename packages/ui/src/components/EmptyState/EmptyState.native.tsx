import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Shapes } from '../../tokens';
import { Button } from '../Button/Button.native';

export interface EmptyStateNativeProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onActionClick?: () => void;
  style?: ViewStyle;
  darkMode?: boolean;
}

export const EmptyState: React.FC<EmptyStateNativeProps> = ({
  title,
  description,
  icon,
  actionLabel,
  onActionClick,
  style,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: activeColors.surfaceContainerLowest,
          borderColor: activeColors.outlineVariant,
        },
        style,
      ]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: activeColors.surfaceContainerHigh }]}>
        {icon || <Text style={{ color: activeColors.onSurfaceVariant, fontSize: 24 }}>📭</Text>}
      </View>
      <Text style={[styles.title, { color: activeColors.onSurface }]}>{title}</Text>
      <Text style={[styles.desc, { color: activeColors.onSurfaceVariant }]}>{description}</Text>
      {actionLabel && onActionClick && (
        <Button onPress={onActionClick} variant="primary" style={{ marginTop: 8 }}>
          {actionLabel}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: parseInt(Shapes.borderRadius.md, 10),
    borderWidth: 1.5,
    borderStyle: 'dashed',
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  desc: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
});
