import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { H2, H3, Body, Caption, Colors, Button } from '@fooddash/ui';
import { useGetTicketsQuery } from '../../store/api/supportApi';
import { TicketStatus } from '@fooddash/types';

export default function SupportTicketsScreen({ navigation }: any) {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching, refetch } = useGetTicketsQuery({ page, limit: 15 });

  const getStatusColor = (status: string) => {
    switch (status) {
      case TicketStatus.OPEN: return Colors.light.error;
      case TicketStatus.IN_PROGRESS: return Colors.light.primary;
      case TicketStatus.WAITING_ON_CUSTOMER: return Colors.light.warning;
      case TicketStatus.RESOLVED:
      case TicketStatus.CLOSED: return Colors.light.success;
      default: return Colors.light.outline;
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.ticketCard}
      onPress={() => navigation.navigate('TicketChat', { ticketId: item._id })}
    >
      <View style={styles.cardHeader}>
        <H3 style={styles.subject} numberOfLines={1}>{item.subject}</H3>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Caption style={{ color: '#fff', fontWeight: 'bold' }}>{item.status.replace(/_/g, ' ')}</Caption>
        </View>
      </View>
      <Body style={styles.category}>{item.category.replace(/_/g, ' ')}</Body>
      <Caption style={styles.date}>Last updated: {new Date(item.updatedAt).toLocaleString()}</Caption>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <H3>←</H3>
        </TouchableOpacity>
        <H2 style={styles.headerTitle}>Support</H2>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Button
          variant="primary"
          onPress={() => navigation.navigate('CreateTicket')}
          style={{ marginBottom: 16 }}
        >
          Create New Ticket
        </Button>

        {isLoading && page === 1 ? (
          <ActivityIndicator color={Colors.light.primary} style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={data?.data || []}
            keyExtractor={item => item._id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={<Body style={styles.emptyText}>No support tickets found.</Body>}
            onRefresh={refetch}
            refreshing={isFetching && page === 1}
            onEndReached={() => {
              if (data && data.page < data.pages) {
                setPage(p => p + 1);
              }
            }}
            onEndReachedThreshold={0.5}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: Colors.light.outlineVariant
  },
  backButton: { padding: 8 },
  headerTitle: { fontWeight: 'bold' },
  content: { flex: 1, padding: 16 },
  listContainer: { paddingBottom: 20 },
  emptyText: { textAlign: 'center', marginTop: 40, color: Colors.light.onSurfaceVariant },
  ticketCard: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  subject: { flex: 1, fontWeight: 'bold', marginRight: 8 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  category: { color: Colors.light.onSurfaceVariant, marginBottom: 8 },
  date: { color: Colors.light.outline },
});
