import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { H2, H3, Body, Caption, Colors } from '@fooddash/ui';
import { useGetWalletBalanceQuery, useGetWalletTransactionsQuery } from '../../store/api/walletApi';

export default function WalletScreen({ navigation }: any) {
  const [page, setPage] = useState(1);
  const { data: balanceData, isLoading: isLoadingBalance } = useGetWalletBalanceQuery();
  const { data: txData, isLoading: isLoadingTx, isFetching, refetch } = useGetWalletTransactionsQuery({ page, limit: 15 });

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.txItem}>
      <View style={styles.txRow}>
        <H3 style={styles.reason}>{item.reason.replace(/_/g, ' ')}</H3>
        <H3 style={[styles.amount, { color: item.type === 'CREDIT' ? Colors.light.success : Colors.light.error }]}>
          {item.type === 'CREDIT' ? '+' : '-'}${item.amount.toFixed(2)}
        </H3>
      </View>
      {item.description && <Body style={styles.desc}>{item.description}</Body>}
      <Caption style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Caption>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <H3>←</H3>
        </TouchableOpacity>
        <H2 style={styles.headerTitle}>My Wallet</H2>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.balanceCard}>
        <Caption style={styles.balanceLabel}>Available Balance</Caption>
        {isLoadingBalance ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <H2 style={styles.balanceAmount}>${balanceData?.balance?.toFixed(2) || '0.00'}</H2>
        )}
      </View>

      <View style={styles.historyContainer}>
        <H3 style={styles.historyTitle}>Transaction History</H3>
        {isLoadingTx && page === 1 ? (
          <ActivityIndicator color={Colors.light.primary} />
        ) : (
          <FlatList
            data={txData?.items || []}
            keyExtractor={item => item._id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={<Body style={styles.emptyText}>No transactions yet.</Body>}
            onRefresh={refetch}
            refreshing={isFetching && page === 1}
            onEndReached={() => {
              if (txData && txData.page < txData.totalPages) {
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
  balanceCard: {
    backgroundColor: Colors.light.primary,
    margin: 16,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  balanceLabel: { color: '#fff', opacity: 0.8, marginBottom: 8 },
  balanceAmount: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
  historyContainer: { flex: 1, backgroundColor: Colors.light.surface },
  historyTitle: { padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.light.outlineVariant },
  listContainer: { paddingBottom: 20 },
  emptyText: { textAlign: 'center', marginTop: 40, color: Colors.light.onSurfaceVariant },
  txItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.light.surfaceContainerHigh },
  txRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  reason: { textTransform: 'capitalize', fontWeight: 'bold' },
  amount: { fontWeight: 'bold' },
  desc: { color: Colors.light.onSurfaceVariant, marginBottom: 4 },
  date: { color: Colors.light.outline },
});
