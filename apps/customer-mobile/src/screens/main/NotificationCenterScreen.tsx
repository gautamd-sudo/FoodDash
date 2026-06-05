import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { H2, H3, Body, Caption, Colors } from '@fooddash/ui';
import { useGetNotificationsQuery, useMarkNotificationReadMutation, useMarkAllNotificationsReadMutation } from '../../store/api/notificationsApi';

export default function NotificationCenterScreen({ navigation }: any) {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, isError, refetch } = useGetNotificationsQuery({ page, limit: 20 });
  const [markAsRead] = useMarkNotificationReadMutation();
  const [markAllRead, { isLoading: isMarkingAll }] = useMarkAllNotificationsReadMutation();

  const handleNotificationPress = async (id: string, isRead: boolean) => {
    if (!isRead) {
      try {
        await markAsRead(id).unwrap();
      } catch (error) {
        console.error('Failed to mark notification as read:', error);
      }
    }
  };

  const handleMarkAll = async () => {
    try {
      await markAllRead().unwrap();
      refetch();
    } catch (error) {
      Alert.alert('Error', 'Failed to mark all as read');
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        !item.isRead && styles.unreadItem
      ]}
      onPress={() => handleNotificationPress(item._id || item.id, item.isRead)}
    >
      <View style={styles.notificationContent}>
        <View style={styles.headerRow}>
          <H3 style={[styles.title, !item.isRead && styles.unreadText]}>{item.title}</H3>
          {!item.isRead && <View style={styles.unreadDot} />}
        </View>
        <Body style={styles.body}>{item.message}</Body>
        <Caption style={styles.timestamp}>{new Date(item.createdAt).toLocaleString()}</Caption>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <H3>←</H3>
        </TouchableOpacity>
        <H2 style={styles.headerTitle}>Notifications</H2>
        <TouchableOpacity onPress={handleMarkAll} disabled={isMarkingAll}>
          <Caption style={{ color: Colors.light.primary, fontWeight: 'bold' }}>Mark All Read</Caption>
        </TouchableOpacity>
      </View>

      {isLoading && page === 1 ? (
        <ActivityIndicator size="large" color={Colors.light.primary} style={styles.loader} />
      ) : isError ? (
        <Body style={styles.errorText}>Failed to load notifications</Body>
      ) : (
        <FlatList
          data={data?.items || []}
          keyExtractor={(item) => item._id || item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={<Body style={styles.emptyText}>No notifications yet.</Body>}
          onRefresh={refetch}
          refreshing={isFetching && page === 1}
          onEndReached={() => {
            if (data && data.page < data.totalPages) {
              setPage(prev => prev + 1);
            }
          }}
          onEndReachedThreshold={0.5}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: Colors.light.onSurface,
  },
  placeholder: {
    width: 40,
  },
  loader: {
    marginTop: 40,
  },
  errorText: {
    textAlign: 'center',
    marginTop: 40,
    color: Colors.light.error,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: Colors.light.onSurfaceVariant,
  },
  listContainer: {
    paddingBottom: 24,
  },
  notificationItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.surfaceContainerHigh,
    backgroundColor: Colors.light.surface,
  },
  unreadItem: {
    backgroundColor: Colors.light.surfaceContainerLow,
  },
  notificationContent: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontWeight: '500',
    color: Colors.light.onSurface,
    flex: 1,
  },
  unreadText: {
    fontWeight: 'bold',
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.light.primary,
    marginLeft: 8,
  },
  body: {
    color: Colors.light.onSurfaceVariant,
    marginBottom: 8,
  },
  timestamp: {
    color: Colors.light.onSurfaceVariant,
    fontSize: 12,
  },
});
