import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { H2, Body, Caption, MenuItemCard, Colors } from '@fooddash/ui';
import { useAppDispatch } from '../../store';
import { addToCart } from '../../store/slices/cartSlice';

const MOCK_RESTAURANTS_DETAILS: Record<string, any> = {
  'rest-1': {
    name: 'Burger Craft',
    rating: 4.8,
    tags: ['Burgers', 'Fast Food'],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
  },
  'rest-2': {
    name: 'Pizza Di Roma',
    rating: 4.6,
    tags: ['Pizza', 'Italian'],
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
  },
  'rest-3': {
    name: 'Sushi Zen',
    rating: 4.9,
    tags: ['Sushi', 'Japanese'],
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
  },
};

const MOCK_MENU = [
  {
    id: 'menu-1',
    name: 'Classic Wagyu Burger',
    description:
      'Double wagyu beef patty, cheddar cheese, special truffle aioli, toasted brioche bun.',
    price: 1800,
    priceText: '$18.00',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    category: 'Burgers',
  },
  {
    id: 'menu-2',
    name: 'Truffle Fries',
    description:
      'Crispy golden fries tossed in white truffle oil, grated parmesan cheese, fresh parsley.',
    price: 750,
    priceText: '$7.50',
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500',
    category: 'Sides',
  },
  {
    id: 'menu-3',
    name: 'Craft IPA Beer',
    description: 'Local artisanal IPA with refreshing citrus notes and crisp bitter finish.',
    price: 600,
    priceText: '$6.00',
    category: 'Drinks',
  },
];

export default function RestaurantDetailScreen({ route, navigation }: any) {
  const { restaurantId } = route.params;
  const restaurant = MOCK_RESTAURANTS_DETAILS[restaurantId] || MOCK_RESTAURANTS_DETAILS['rest-1'];
  const [selectedCategory, setSelectedCategory] = useState('Burgers');
  const dispatch = useAppDispatch();

  const handleAddItem = (item: any) => {
    dispatch(
      addToCart({
        item: {
          menuItemId: item.id,
          name: item.name,
          quantity: 1,
          basePrice: item.price,
          selectedModifiers: [],
        },
        restaurantId,
        deliveryFee: 299, // $2.99 Delivery Fee
      }),
    );
    Alert.alert('Success', `${item.name} added to cart!`);
  };

  const filteredMenu = MOCK_MENU.filter((m) => m.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
      {/* Custom Back Button */}
      <View style={styles.backBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Body style={{ color: Colors.light.primary, fontWeight: 'bold' }}>← Back</Body>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <Image source={{ uri: restaurant.imageUrl }} style={styles.heroImage} />

        <View style={styles.infoWrapper}>
          <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>{restaurant.name}</H2>
          <Body style={{ marginTop: 4, color: Colors.light.onSurfaceVariant }}>
            ⭐ {restaurant.rating} • {restaurant.tags.join(', ')}
          </Body>
          <Caption style={{ marginTop: 8, color: Colors.light.outline }}>
            📍 Delivery ETA: 20-30 min
          </Caption>
        </View>

        {/* Category selector */}
        <View style={styles.tabContainer}>
          {['Burgers', 'Sides', 'Drinks'].map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.tabBtn,
                selectedCategory === cat
                  ? { borderBottomColor: Colors.light.primary, borderBottomWidth: 3 }
                  : {},
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Body
                style={[
                  styles.tabText,
                  {
                    color:
                      selectedCategory === cat
                        ? Colors.light.primary
                        : Colors.light.onSurfaceVariant,
                  },
                ]}
              >
                {cat}
              </Body>
            </TouchableOpacity>
          ))}
        </View>

        {/* Menu Items */}
        <View style={styles.menuWrapper}>
          {filteredMenu.map((item) => (
            <MenuItemCard
              key={item.id}
              name={item.name}
              description={item.description}
              priceText={item.priceText}
              imageUrl={item.imageUrl}
              onAddPress={() => handleAddItem(item)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  backBar: {
    height: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  backBtn: {
    alignSelf: 'flex-start',
  },
  heroImage: {
    width: '100%',
    height: 200,
  },
  infoWrapper: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  tabBtn: {
    paddingVertical: 14,
    width: '33%',
    alignItems: 'center',
  },
  tabText: {
    fontWeight: '600',
  },
  menuWrapper: {
    padding: 16,
  },
});
