import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { H3, Body, Colors, RestaurantCard } from '@fooddash/ui';
import { useSearchGlobalQuery } from '../../store/api/restaurantsApi';

const CATEGORIES = [
  { name: 'Burgers', icon: '🍔', color: '#FFE0B2' },
  { name: 'Pizza', icon: '🍕', color: '#FFCDD2' },
  { name: 'Sushi', icon: '🍣', color: '#E1BEE7' },
  { name: 'Noodles', icon: '🍜', color: '#C8E6C9' },
  { name: 'Salads', icon: '🥗', color: '#D1C4E9' },
  { name: 'Desserts', icon: '🍰', color: '#F8BBD0' },
  { name: 'Tacos', icon: '🌮', color: '#CFD8DC' },
  { name: 'Coffee', icon: '☕', color: '#D7CCC8' },
];

export default function SearchScreen({ navigation }: any) {
  const [query, setQuery] = useState('');
  
  // Throttle or debounce could be added here in a real app
  const { data: searchData, isLoading } = useSearchGlobalQuery(
    { query, limit: 10 },
    { skip: query.length <= 1 }
  );

  const searchResults = searchData?.restaurants || [];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchWrapper}>
        <TextInput
          placeholder="Search restaurants, cuisines..."
          style={styles.searchBar}
          value={query}
          onChangeText={setQuery}
          clearButtonMode="while-editing"
        />
      </View>

      {query.length > 1 ? (
        <View style={{ flex: 1 }}>
          <View style={styles.sectionHeader}>
            <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Search Results</H3>
          </View>
          {isLoading ? (
            <ActivityIndicator size="large" color={Colors.light.primary} style={{ marginTop: 20 }} />
          ) : (
            <FlatList
              data={searchResults}
              keyExtractor={(item) => item._id}
              contentContainerStyle={styles.listContainer}
              renderItem={({ item }) => (
                <View style={{ marginBottom: 16 }}>
                  <RestaurantCard
                    name={item.name}
                    imageUrl={item.imageUrl || 'https://via.placeholder.com/500'}
                    rating={4.8}
                    tags={item.cuisineTypes || []}
                    etaText="20-30 min"
                    deliveryFeeText="Free Delivery"
                    priceRangeText="$$"
                    onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: item._id, restaurant: item })}
                    id={item._id}
                  />
                </View>
              )}
              ListEmptyComponent={
                <Body style={{ textAlign: 'center', marginTop: 20, color: Colors.light.onSurfaceVariant }}>
                  No restaurants found for "{query}".
                </Body>
              }
            />
          )}
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <View style={styles.sectionHeader}>
            <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Top Categories</H3>
          </View>

          <FlatList
            data={CATEGORIES}
            keyExtractor={(item) => item.name}
            numColumns={2}
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={[styles.card, { backgroundColor: item.color }]}
                onPress={() => setQuery(item.name)}
              >
                <Body style={{ fontSize: 32 }}>{item.icon}</Body>
                <H3 style={{ marginTop: 8, fontWeight: 'bold', color: '#1a1c1e' }}>{item.name}</H3>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  searchWrapper: {
    padding: 16,
  },
  searchBar: {
    backgroundColor: Colors.light.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.light.onSurface,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingBottom: 24,
  },
  card: {
    flex: 1,
    height: 120,
    margin: 8,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
});
