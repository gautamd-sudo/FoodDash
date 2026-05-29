import React from 'react';
import { View, TextInput, TouchableOpacity, ViewStyle, TextStyle, StyleSheet } from 'react-native';
import { Colors, Shapes } from '../../tokens';

export interface SearchBarNativeProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onFilterPress?: () => void;
  showFilter?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  darkMode?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const SearchBar: React.FC<SearchBarNativeProps> = ({
  placeholder = 'Search for dishes or restaurants',
  value,
  onChangeText,
  onFilterPress,
  showFilter = true,
  style,
  inputStyle,
  darkMode = false,
  leadingIcon,
  trailingIcon,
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
      <View style={styles.iconLeft}>
        {leadingIcon ?? (
          <View style={[styles.bullet, { backgroundColor: activeColors.onSurfaceVariant }]} />
        )}
      </View>
      <TextInput
        style={[
          styles.input,
          { color: activeColors.onSurface },
          showFilter ? { paddingRight: 48 } : {},
          inputStyle,
        ]}
        placeholder={placeholder}
        placeholderTextColor={activeColors.onSurfaceVariant}
        value={value}
        onChangeText={onChangeText}
      />
      {showFilter && (
        <TouchableOpacity style={styles.iconRight} onPress={onFilterPress} activeOpacity={0.7}>
          {trailingIcon ?? (
            <View style={[styles.filterMock, { backgroundColor: activeColors.primary }]} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 56,
    borderWidth: 1.5,
    borderRadius: parseInt(Shapes.borderRadius.md, 10),
    paddingHorizontal: 16,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingLeft: 36,
    fontSize: 16,
  },
  iconLeft: {
    position: 'absolute',
    left: 16,
    zIndex: 1,
  },
  iconRight: {
    position: 'absolute',
    right: 16,
    zIndex: 1,
  },
  bullet: {
    width: 20,
    height: 20,
    borderRadius: 10,
    opacity: 0.5,
  },
  filterMock: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
});
