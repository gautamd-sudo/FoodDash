import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { H2, Body, Caption, MenuItemCard, Colors } from '@fooddash/ui';
import { useGetMenuCategoriesQuery, useGetMenuItemsQuery } from '../../store/api/menusApi';
import { useGetRestaurantByIdQuery } from '../../store/api/restaurantsApi';
import { useGetCartQuery, useAddToCartMutation, useClearCartMutation } from '../../store/api/cartApi';

export default function RestaurantDetailScreen({ route, navigation }: any) {
  const { restaurantId, restaurant: initialRestaurant } = route.params;
  const { data: restaurantData, isLoading: isLoadingRest } = useGetRestaurantByIdQuery(restaurantId, { skip: !!initialRestaurant });
  const { data: categories, isLoading: isLoadingCat } = useGetMenuCategoriesQuery(restaurantId);
  const { data: menuItems, isLoading: isLoadingMenu } = useGetMenuItemsQuery(restaurantId);
  
  const { data: cart } = useGetCartQuery();
  const [addToCart] = useAddToCartMutation();
  const [clearCart] = useClearCartMutation();

  const restaurant = initialRestaurant || restaurantData;

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  useEffect(() => {
    if (categories && categories.length > 0 && !selectedCategoryId) {
      setSelectedCategoryId(categories[0]._id);
    }
  }, [categories, selectedCategoryId]);

  const handleAddItem = async (item: any) => {
    const payload = {
      item: {
        menuItemId: item._id,
        name: item.name,
        quantity: 1,
        basePrice: item.price,
        selectedModifiers: [],
      },
      restaurantId,
      deliveryFee: 299,
    };

    if (cart && cart.restaurantId && cart.restaurantId !== restaurantId) {
      Alert.alert(
        'Different Restaurant',
        'You have items from another restaurant in your cart. Clear the cart and add this item?',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Clear & Add', 
            style: 'destructive',
            onPress: async () => {
              try {
                await clearCart().unwrap();
                await addToCart(payload).unwrap();
                Alert.alert('Success', `${item.name} added to cart!`);
              } catch (e) {
                Alert.alert('Error', 'Failed to add item to cart');
              }
            }
          }
        ]
      );
      return;
    }

    try {
      await addToCart(payload).unwrap();
      Alert.alert('Success', `${item.name} added to cart!`);
    } catch (e) {
      Alert.alert('Error', 'Failed to add item to cart');
    }
  };

  if (isLoadingRest || isLoadingCat || isLoadingMenu) {
    return (
      <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </SafeAreaView>
    );
  }

  if (!restaurant) return null;

  const filteredMenu = menuItems?.filter((m: any) => m.category === selectedCategoryId && m.isAvailable) || [];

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
        <Image source={{ uri: restaurant.imageUrl || 'https://via.placeholder.com/500' }} style={styles.heroImage} />

        <View style={styles.infoWrapper}>
          <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>{restaurant.name}</H2>
          <Body style={{ marginTop: 4, color: Colors.light.onSurfaceVariant }}>
            ⭐ 4.8 • {(restaurant.cuisineTypes || []).join(', ')}
          </Body>
          <Caption style={{ marginTop: 8, color: Colors.light.outline }}>
            📍 Delivery ETA: 20-30 min
          </Caption>
        </View>

        {/* Category selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll}>
          <View style={styles.tabContainer}>
            {categories?.map((cat: any) => (
              <TouchableOpacity
                key={cat._id}
                style={[
                  styles.tabBtn,
                  selectedCategoryId === cat._id
                    ? { borderBottomColor: Colors.light.primary, borderBottomWidth: 3 }
                    : {},
                ]}
                onPress={() => setSelectedCategoryId(cat._id)}
              >
                <Body
                  style={[
                    styles.tabText,
                    {
                      color:
                        selectedCategoryId === cat._id
                          ? Colors.light.primary
                          : Colors.light.onSurfaceVariant,
                    },
                  ]}
                >
                  {cat.name}
                </Body>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Menu Items */}
        <View style={styles.menuWrapper}>
          {filteredMenu.map((item: any) => (
            <MenuItemCard
              key={item._id}
              name={item.name}
              description={item.description}
              priceText={`$${item.price.toFixed(2)}`}
              imageUrl={item.imageUrl || 'https://via.placeholder.com/150'}
              onAddPress={() => handleAddItem(item)}
              id={item._id}
            />
          ))}
          {filteredMenu.length === 0 && (
            <Body style={{ textAlign: 'center', marginTop: 20, color: Colors.light.onSurfaceVariant }}>
              No items available in this category.
            </Body>
          )}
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
  tabScroll: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  tabBtn: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  tabText: {
    fontWeight: '600',
  },
  menuWrapper: {
    padding: 16,
  },
});
