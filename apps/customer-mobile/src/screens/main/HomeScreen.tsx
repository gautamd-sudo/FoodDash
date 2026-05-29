import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { H2, H3, Body, Caption, RestaurantCard, Colors } from '@fooddash/ui';

const CATEGORIES = [
  { name: 'Burgers', icon: '🍔' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Sushi', icon: '🍣' },
  { name: 'Asian', icon: '🍜' },
  { name: 'Salads', icon: '🥗' },
  { name: 'Desserts', icon: '🍰' },
];

const MOCK_RESTAURANTS = [
  {
    id: 'rest-1',
    name: 'Burger Craft',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    rating: 4.8,
    tags: ['Burgers', 'Fast Food'],
    etaText: '20-30 min',
    deliveryFeeText: 'Free Delivery',
    priceRangeText: '$$',
  },
  {
    id: 'rest-2',
    name: 'Pizza Di Roma',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
    rating: 4.6,
    tags: ['Pizza', 'Italian'],
    etaText: '25-35 min',
    deliveryFeeText: '$2.99 Delivery',
    priceRangeText: '$$',
  },
  {
    id: 'rest-3',
    name: 'Sushi Zen',
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
    rating: 4.9,
    tags: ['Sushi', 'Japanese'],
    etaText: '30-40 min',
    deliveryFeeText: '$4.99 Delivery',
    priceRangeText: '$$$',
  },
];

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Caption style={{ color: Colors.light.onSurfaceVariant }}>DELIVER TO</Caption>
        <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
          📍 123 Pine St, San Francisco
        </H3>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {/* Banner */}
        <View style={[styles.banner, { backgroundColor: Colors.light.primary }]}>
          <H2 style={{ color: '#ffffff', fontWeight: 'bold' }}>50% OFF</H2>
          <Body style={{ color: '#ffffff', marginTop: 4 }}>On your first 3 delivery orders!</Body>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Categories</H3>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {CATEGORIES.map((cat, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.catBtn, { backgroundColor: Colors.light.surfaceContainerLow }]}
            >
              <Body style={{ fontSize: 24 }}>{cat.icon}</Body>
              <Caption style={{ marginTop: 4, fontWeight: '600', color: Colors.light.onSurface }}>
                {cat.name}
              </Caption>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Restaurants */}
        <View style={styles.sectionHeader}>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Popular Near You</H3>
        </View>

        <View style={styles.restaurantList}>
          {MOCK_RESTAURANTS.map((item) => (
            <RestaurantCard
              key={item.id}
              name={item.name}
              imageUrl={item.imageUrl}
              rating={item.rating}
              tags={item.tags}
              etaText={item.etaText}
              deliveryFeeText={item.deliveryFeeText}
              priceRangeText={item.priceRangeText}
              onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: item.id })}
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  banner: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
  },
  catScroll: {
    paddingLeft: 16,
    marginBottom: 16,
  },
  catBtn: {
    width: 80,
    height: 80,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  restaurantList: {
    paddingHorizontal: 16,
  },
});
