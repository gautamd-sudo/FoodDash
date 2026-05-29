import React from 'react';
import {
  Modal as RNModal,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { Colors } from '../../tokens';

export interface ModalNativeProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  darkMode?: boolean;
  style?: ViewStyle;
}

export const Modal: React.FC<ModalNativeProps> = ({
  isOpen,
  onClose,
  title,
  children,
  darkMode = false,
  style,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  return (
    <RNModal visible={isOpen} transparent={true} animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View
          style={[
            styles.container,
            {
              backgroundColor: activeColors.surfaceContainerLowest,
              borderColor: activeColors.outlineVariant,
            },
            style,
          ]}
          onStartShouldSetResponder={() => true}
        >
          <View style={[styles.header, { borderBottomColor: activeColors.outlineVariant }]}>
            <Text style={[styles.title, { color: activeColors.onSurface }]}>
              {title || 'Modal'}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text
                style={{ color: activeColors.onSurfaceVariant, fontSize: 18, fontWeight: 'bold' }}
              >
                ✕
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.body}>{children}</View>
        </View>
      </TouchableOpacity>
    </RNModal>
  );
};

// BottomSheet / Drawer equivalent for React Native
export const Drawer: React.FC<ModalNativeProps> = ({
  isOpen,
  onClose,
  title,
  children,
  darkMode = false,
  style,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  return (
    <RNModal visible={isOpen} transparent={true} animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View
          style={[
            styles.sheetContainer,
            { backgroundColor: activeColors.surfaceContainerLowest },
            style,
          ]}
          onStartShouldSetResponder={() => true}
        >
          <View style={styles.grabHandle} />
          <View style={[styles.sheetHeader, { borderBottomColor: activeColors.outlineVariant }]}>
            <Text style={[styles.title, { color: activeColors.onSurface }]}>{title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text
                style={{ color: activeColors.onSurfaceVariant, fontSize: 18, fontWeight: 'bold' }}
              >
                ✕
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.sheetBody}>{children}</View>
        </View>
      </TouchableOpacity>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    borderRadius: 12,
    borderWidth: 0.5,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 4,
  },
  body: {
    padding: 20,
  },
  sheetContainer: {
    width: '100%',
    marginTop: 'auto',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 32,
  },
  grabHandle: {
    width: 40,
    height: 5,
    backgroundColor: '#dadadc',
    borderRadius: 2.5,
    alignSelf: 'center',
    marginVertical: 10,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
  },
  sheetBody: {
    padding: 20,
  },
});
