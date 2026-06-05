import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { H2, H3, Body, Caption, Colors, SearchBar } from '@fooddash/ui';
import { useGetOrdersQuery } from '../../store/api/ordersApi';
import { Order } from '@fooddash/types';

export default function OrdersScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<'current' | 'past'>('current');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  // Debounce search
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const { data, isLoading, isFetching } = useGetOrdersQuery({
    page,
    limit,
    type: activeTab,
    search: debouncedSearch,
  });

  const orders = data?.orders || [];
  const total = data?.total || 0;

  const handleEndReached = () => {
    if (orders.length < total && !isFetching) {
      setPage((prev) => prev + 1);
    }
  };

  const renderOrder = ({ item: order }: { item: Order }) => {
    const restaurantName = (order as any).restaurant?.name || 'Restaurant';
    const itemSummary = order.items?.map(i => `${i.quantity}x ${i.name}`).join(', ') || 'No items';
    
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('OrderDetails', { orderId: order.id })}
      >
        <View style={styles.cardHeader}>
          <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
            {restaurantName}
          </H3>
          <Body style={{ color: activeTab === 'current' ? Colors.light.primary : Colors.light.onSurfaceVariant, fontWeight: 'bold' }}>
            {order.status}
          </Body>
        </View>
        <Body style={{ marginTop: 4, color: Colors.light.onSurfaceVariant }}>
          {itemSummary}
        </Body>
        <View style={[styles.cardFooter, { borderTopColor: Colors.light.outlineVariant }]}>
          <Caption style={{ color: Colors.light.outline }}>
            {new Date(order.createdAt).toLocaleDateString()}
          </Caption>
          <Body style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
            ${order.total.toFixed(2)}
          </Body>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginBottom: 16 }}>
          My Orders
        </H2>
        <SearchBar
          placeholder="Search orders..."
          value={search}
          onChangeText={setSearch}
          showFilter={false}
        />
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'current' && styles.activeTab]}
            onPress={() => { setActiveTab('current'); setPage(1); }}
          >
            <Body style={[styles.tabText, activeTab === 'current' && styles.activeTabText]}>
              Current
            </Body>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'past' && styles.activeTab]}
            onPress={() => { setActiveTab('past'); setPage(1); }}
          >
            <Body style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
              Past
            </Body>
          </TouchableOpacity>
        </View>
      </View>

      {isLoading && page === 1 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.light.primary} />
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={{ padding: 16 }}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetching && page > 1 ? (
              <ActivityIndicator size="small" color={Colors.light.primary} style={{ margin: 16 }} />
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Body style={{ color: Colors.light.onSurfaceVariant }}>
                No orders found.
              </Body>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginTop: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: Colors.light.primary,
  },
  tabText: {
    color: Colors.light.onSurfaceVariant,
  },
  activeTabText: {
    color: Colors.light.primary,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 0.5,
    borderColor: Colors.light.outlineVariant,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 0.5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
});
