import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, ActivityIndicator, FlatList } from 'react-native';
import { H2, H3, Body, Caption, RestaurantCard, Colors } from '@fooddash/ui';
import { useGetRestaurantsQuery } from '../../store/api/restaurantsApi';
import { useGetNotificationsQuery } from '../../store/api/notificationsApi';

const CATEGORIES = [
  { name: 'All', icon: '🍽️' },
  { name: 'Burgers', icon: '🍔' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Sushi', icon: '🍣' },
  { name: 'Asian', icon: '🍜' },
  { name: 'Salads', icon: '🥗' },
  { name: 'Desserts', icon: '🍰' },
];

export default function HomeScreen({ navigation }: any) {
  const { data: restaurants, isLoading } = useGetRestaurantsQuery();
  const { data: notifications } = useGetNotificationsQuery(undefined, { pollingInterval: 30000 }); // Optional polling for live updates
  const [selectedCategory, setSelectedCategory] = useState('All');

  const unreadCount = notifications?.filter(n => !n.isRead).length || 0;

  const approvedRestaurants = restaurants?.filter(r => r.approvalStatus === 'APPROVED') || [];
  
  const filteredRestaurants = selectedCategory === 'All' 
    ? approvedRestaurants 
    : approvedRestaurants.filter(r => r.cuisineTypes?.includes(selectedCategory));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Caption style={{ color: Colors.light.onSurfaceVariant }}>DELIVER TO</Caption>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
            📍 123 Pine St, San Francisco
          </H3>
        </View>
        <TouchableOpacity 
          style={styles.bellIcon} 
          onPress={() => navigation.navigate('NotificationCenter')}
        >
          <H3>🔔</H3>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Caption style={styles.badgeText}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </Caption>
            </View>
          )}
        </TouchableOpacity>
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
          {CATEGORIES.map((cat, idx) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <TouchableOpacity
                key={idx}
                onPress={() => setSelectedCategory(cat.name)}
                style={[
                  styles.catBtn, 
                  { backgroundColor: isSelected ? Colors.light.primary : Colors.light.surfaceContainerLow }
                ]}
              >
                <Body style={{ fontSize: 24 }}>{cat.icon}</Body>
                <Caption style={{ marginTop: 4, fontWeight: '600', color: isSelected ? '#fff' : Colors.light.onSurface }}>
                  {cat.name}
                </Caption>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Restaurants */}
        <View style={styles.sectionHeader}>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Popular Near You</H3>
        </View>

        {isLoading ? (
          <ActivityIndicator size="large" color={Colors.light.primary} style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={filteredRestaurants}
            keyExtractor={(item) => item._id}
            contentContainerStyle={styles.restaurantList}
            initialNumToRender={5}
            maxToRenderPerBatch={10}
            windowSize={5}
            removeClippedSubviews={true}
            ListEmptyComponent={
              <Body style={{ textAlign: 'center', marginTop: 20, color: Colors.light.onSurfaceVariant }}>
                No restaurants found for this category.
              </Body>
            }
            renderItem={({ item }) => (
              <RestaurantCard
                id={item._id}
                name={item.name}
                imageUrl={item.imageUrl || 'https://via.placeholder.com/500'}
                rating={4.8}
                tags={item.cuisineTypes || []}
                etaText="20-30 min"
                deliveryFeeText="Free Delivery"
                priceRangeText="$$"
                onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: item._id, restaurant: item })}
              />
            )}
          />
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  headerLeft: {
    flex: 1,
  },
  bellIcon: {
    padding: 8,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: Colors.light.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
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

