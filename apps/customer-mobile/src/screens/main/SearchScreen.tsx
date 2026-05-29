import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { H3, Body, Colors } from '@fooddash/ui';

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

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchWrapper}>
        <TextInput
          placeholder="Search restaurants, dishes..."
          style={styles.searchBar}
          value={query}
          onChangeText={setQuery}
          clearButtonMode="while-editing"
        />
      </View>

      <View style={styles.sectionHeader}>
        <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Top Categories</H3>
      </View>

      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item.name}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: item.color }]}>
            <Body style={{ fontSize: 32 }}>{item.icon}</Body>
            <H3 style={{ marginTop: 8, fontWeight: 'bold', color: '#1a1c1e' }}>{item.name}</H3>
          </TouchableOpacity>
        )}
      />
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
