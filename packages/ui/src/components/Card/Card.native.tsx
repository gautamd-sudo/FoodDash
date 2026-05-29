import React from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  ViewStyle,
  StyleSheet,
  StyleProp,
} from 'react-native';
import { Colors, Shapes } from '../../tokens';

// Card
export interface CardNativeProps {
  children: React.ReactNode;
  elevation?: 0 | 1 | 2;
  borderRadius?: 'DEFAULT' | 'md' | 'lg' | 'full';
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  darkMode?: boolean;
}

export const Card: React.FC<CardNativeProps> = ({
  children,
  elevation = 1,
  borderRadius = 'DEFAULT',
  style,
  onPress,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  const cardStyle: StyleProp<ViewStyle> = [
    {
      backgroundColor: activeColors.surfaceContainerLowest,
      borderRadius: parseInt(Shapes.borderRadius[borderRadius], 10),
      borderWidth: elevation === 0 ? 1 : 0.5,
      borderColor: activeColors.outlineVariant,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: elevation === 2 ? 8 : 1 },
      shadowOpacity: elevation === 0 ? 0 : elevation === 2 ? 0.15 : 0.05,
      shadowRadius: elevation === 0 ? 0 : elevation === 2 ? 16 : 4,
      elevation: elevation === 0 ? 0 : elevation === 2 ? 8 : 2,
    },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity style={cardStyle} onPress={onPress} activeOpacity={0.9}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};

// RestaurantCard
export interface RestaurantCardNativeProps {
  name: string;
  imageUrl: string;
  rating: number;
  tags: string[];
  etaText: string;
  deliveryFeeText: string;
  priceRangeText?: string;
  onPress?: () => void;
  darkMode?: boolean;
}

export const RestaurantCard: React.FC<RestaurantCardNativeProps> = ({
  name,
  imageUrl,
  rating,
  tags,
  etaText,
  deliveryFeeText,
  priceRangeText = '$$',
  onPress,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  return (
    <Card style={styles.resCard} onPress={onPress} darkMode={darkMode}>
      <View style={styles.resImageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.resImage} />
        <View style={[styles.resRatingBadge, { backgroundColor: 'rgba(255, 255, 255, 0.9)' }]}>
          <Text style={styles.resRatingStar}>★</Text>
          <Text style={[styles.resRatingText, { color: '#1a1c1e' }]}>{rating.toFixed(1)}</Text>
        </View>
      </View>
      <View style={styles.resInfo}>
        <View style={styles.resHeader}>
          <Text style={[styles.resName, { color: activeColors.onSurface }]}>{name}</Text>
          <Text style={[styles.resTags, { color: activeColors.onSurfaceVariant }]}>
            {priceRangeText} • {tags.slice(0, 2).join(', ')}
          </Text>
        </View>
        <View style={styles.resMeta}>
          <Text style={[styles.resMetaText, { color: activeColors.onSurfaceVariant }]}>
            ⏱ {etaText} | 🛵 {deliveryFeeText}
          </Text>
        </View>
      </View>
    </Card>
  );
};

// MenuItemCard
export interface MenuItemCardNativeProps {
  name: string;
  description: string;
  priceText: string;
  imageUrl?: string;
  onAddPress?: () => void;
  isAvailable?: boolean;
  darkMode?: boolean;
}

export const MenuItemCard: React.FC<MenuItemCardNativeProps> = ({
  name,
  description,
  priceText,
  imageUrl,
  onAddPress,
  isAvailable = true,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;

  return (
    <Card style={[styles.menuCard, { opacity: isAvailable ? 1 : 0.6 }]} darkMode={darkMode}>
      <View style={styles.menuTextContainer}>
        <Text style={[styles.menuName, { color: activeColors.onSurface }]}>{name}</Text>
        <Text style={[styles.menuDesc, { color: activeColors.onSurfaceVariant }]} numberOfLines={2}>
          {description}
        </Text>
        <View style={styles.menuPriceRow}>
          <Text style={[styles.menuPrice, { color: activeColors.primary }]}>{priceText}</Text>
          {!imageUrl && isAvailable && onAddPress && (
            <TouchableOpacity
              style={[styles.menuAddBtn, { backgroundColor: activeColors.primaryContainer }]}
              onPress={onAddPress}
            >
              <Text style={{ color: activeColors.onPrimaryContainer, fontWeight: 'bold' }}>
                Add
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      {imageUrl && (
        <View style={styles.menuImageContainer}>
          <Image source={{ uri: imageUrl }} style={styles.menuImage} />
          {isAvailable && onAddPress && (
            <TouchableOpacity
              style={[
                styles.menuAddBtnFloating,
                { backgroundColor: activeColors.primaryContainer },
              ]}
              onPress={onAddPress}
            >
              <Text
                style={{ color: activeColors.onPrimaryContainer, fontWeight: 'bold', fontSize: 12 }}
              >
                Add
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  resCard: {
    padding: 0,
    overflow: 'hidden',
    marginBottom: 16,
  },
  resImageContainer: {
    width: '100%',
    height: 180,
    position: 'relative',
  },
  resImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  resRatingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  resRatingStar: {
    color: '#FF9800',
    marginRight: 4,
  },
  resRatingText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  resInfo: {
    padding: 16,
  },
  resHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  resName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  resTags: {
    fontSize: 12,
  },
  resMeta: {
    marginTop: 4,
  },
  resMetaText: {
    fontSize: 14,
  },
  menuCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
  },
  menuTextContainer: {
    flex: 1,
    paddingRight: 16,
  },
  menuName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  menuDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  menuPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuPrice: {
    fontSize: 15,
    fontWeight: '600',
  },
  menuAddBtn: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  menuImageContainer: {
    width: 80,
    height: 80,
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  menuImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  menuAddBtnFloating: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    paddingVertical: 2,
  },
});
