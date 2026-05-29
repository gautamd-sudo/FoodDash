import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../../tokens';

export interface BottomNavItemNative {
  id: string;
  label: string;
  icon: React.ReactNode;
  onPress?: () => void;
}

export interface BottomNavBarNativeProps {
  activeId: string;
  items: BottomNavItemNative[];
  darkMode?: boolean;
}

export const BottomNavBar: React.FC<BottomNavBarNativeProps> = ({
  activeId,
  items,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: activeColors.surface, borderTopColor: activeColors.outlineVariant },
      ]}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.tabBtn,
              isActive ? { backgroundColor: activeColors.primaryContainer } : {},
            ]}
            onPress={item.onPress}
            activeOpacity={0.8}
          >
            {item.icon}
            <Text
              style={[
                styles.tabLabel,
                {
                  color: isActive ? activeColors.onPrimaryContainer : activeColors.onSurfaceVariant,
                },
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: 80,
    borderTopWidth: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
});
