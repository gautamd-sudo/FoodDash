import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, ActivityIndicator, TouchableOpacity, Alert, Share } from 'react-native';
import { H1, H2, H3, Body, Button, Colors } from '@fooddash/ui';
import { useGetReferralStatsQuery } from '../../store/api/referralsApi';
import { formatPrice } from '@fooddash/shared';

export default function ReferralScreen({ navigation }: any) {
  const { data: stats, isLoading } = useGetReferralStatsQuery();

  const handleShare = async () => {
    if (!stats?.referralCode) return;
    try {
      await Share.share({
        message: `Use my code ${stats.referralCode} to get $10 off your first order on FoodDash!`,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share code');
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <H1 style={{ color: Colors.light.onSurface, fontWeight: 'bold' }}>Refer & Earn</H1>
          <Body style={{ color: Colors.light.onSurfaceVariant, marginTop: 8 }}>
            Invite friends to FoodDash. They get $10 off their first order, and you get $10 in credit once they order!
          </Body>
        </View>

        <View style={styles.codeContainer}>
          <H3 style={{ color: Colors.light.onSurface, marginBottom: 8 }}>Your Referral Code</H3>
          <View style={styles.codeBox}>
            <H2 style={{ color: Colors.light.primary, fontWeight: 'bold', letterSpacing: 2 }}>
              {stats?.referralCode || '...'}
            </H2>
          </View>
          <Button variant="primary" style={{ marginTop: 16 }} onPress={handleShare}>
            Share Code
          </Button>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <H2 style={{ fontWeight: 'bold' }}>{stats?.completedCount || 0}</H2>
            <Body style={{ color: Colors.light.onSurfaceVariant }}>Friends Joined</Body>
          </View>
          <View style={styles.statBox}>
            <H2 style={{ fontWeight: 'bold', color: Colors.light.primary }}>
              {formatPrice(stats?.totalEarned || 0)}
            </H2>
            <Body style={{ color: Colors.light.onSurfaceVariant }}>Earned</Body>
          </View>
        </View>

        <View style={styles.historyContainer}>
          <H3 style={{ fontWeight: 'bold', marginBottom: 12 }}>Referral History</H3>
          {stats?.history && stats.history.length > 0 ? (
            stats.history.map((event) => (
              <View key={event.id} style={styles.historyItem}>
                <View>
                  <Body style={{ fontWeight: 'bold' }}>{event.friendName || 'Unknown Friend'}</Body>
                  <Body style={{ color: Colors.light.onSurfaceVariant, fontSize: 12 }}>
                    {new Date(event.date).toLocaleDateString()}
                  </Body>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Body style={{ color: event.status === 'COMPLETED' ? Colors.light.primary : Colors.light.onSurfaceVariant, fontWeight: 'bold' }}>
                    {event.status === 'COMPLETED' ? `+${formatPrice(event.reward)}` : 'Pending'}
                  </Body>
                </View>
              </View>
            ))
          ) : (
            <Body style={{ color: Colors.light.onSurfaceVariant }}>No referrals yet. Start inviting!</Body>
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
  scrollContent: {
    padding: 24,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
    textAlign: 'center',
  },
  codeContainer: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    marginBottom: 32,
  },
  codeBox: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    backgroundColor: Colors.light.primaryContainer,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.primary,
    borderStyle: 'dashed',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  historyContainer: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.outlineVariant,
  },
});
