import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { H1, H2, H3, Body, Colors } from '@fooddash/ui';
import { useGetRatingsByTargetQuery, useGetRatingStatsQuery } from '../../store/api/ratingsApi';
import { useAppSelector } from '../../store';

export default function RatingsScreen() {
  const user = useAppSelector(state => state.auth.user);
  const driverId = user?.id; // In this app, the driver is the current user. Assuming driver ID is the user's ID.

  const { data: stats, isLoading: isStatsLoading } = useGetRatingStatsQuery(driverId || '', { skip: !driverId });
  const { data: ratings, isLoading: isRatingsLoading } = useGetRatingsByTargetQuery(driverId || '', { skip: !driverId });

  if (isStatsLoading || isRatingsLoading) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <H1 style={{ color: Colors.light.onSurface, fontWeight: 'bold' }}>My Ratings</H1>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <H2 style={{ fontWeight: 'bold', color: Colors.light.primary }}>{stats?.averageScore || '0.0'}</H2>
            <H3 style={{ color: Colors.light.primary }}>★</H3>
          </View>
          <View style={styles.statBox}>
            <H2 style={{ fontWeight: 'bold' }}>{stats?.totalReviews || 0}</H2>
            <Body style={{ color: Colors.light.onSurfaceVariant }}>Total Reviews</Body>
          </View>
        </View>

        <View style={styles.distributionContainer}>
          <H3 style={{ fontWeight: 'bold', marginBottom: 12 }}>Rating Distribution</H3>
          {[5, 4, 3, 2, 1].map((star) => {
            const count = stats?.distribution?.[star as keyof typeof stats.distribution] || 0;
            const total = stats?.totalReviews || 1;
            const percentage = (count / total) * 100;
            return (
              <View key={star} style={styles.distributionRow}>
                <Body style={styles.starText}>{star} Stars</Body>
                <View style={styles.barContainer}>
                  <View style={[styles.barFill, { width: `${percentage}%` }]} />
                </View>
                <Body style={styles.countText}>{count}</Body>
              </View>
            );
          })}
        </View>

        <View style={styles.reviewsContainer}>
          <H3 style={{ fontWeight: 'bold', marginBottom: 12 }}>Recent Reviews</H3>
          {ratings && ratings.length > 0 ? (
            ratings.map((rating) => (
              <View key={rating._id} style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <View>
                    <Body style={{ fontWeight: 'bold' }}>{rating.customerId?.name || 'Customer'}</Body>
                    <Body style={{ color: Colors.light.onSurfaceVariant, fontSize: 12 }}>
                      {new Date(rating.createdAt).toLocaleDateString()}
                    </Body>
                  </View>
                  <H3 style={{ color: Colors.light.primary }}>
                    {'★'.repeat(rating.score)}
                    <Body style={{ color: Colors.light.outlineVariant }}>{'★'.repeat(5 - rating.score)}</Body>
                  </H3>
                </View>
                {rating.comment ? (
                  <Body style={{ marginTop: 8, fontStyle: 'italic', color: Colors.light.onSurfaceVariant }}>
                    "{rating.comment}"
                  </Body>
                ) : null}
              </View>
            ))
          ) : (
            <Body style={{ color: Colors.light.onSurfaceVariant, textAlign: 'center', marginTop: 16 }}>
              No reviews yet. Keep up the great driving!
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
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  distributionContainer: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    marginBottom: 24,
  },
  distributionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  starText: {
    width: 60,
    color: Colors.light.onSurfaceVariant,
  },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.light.surfaceContainerHighest,
    borderRadius: 4,
    overflow: 'hidden',
    marginHorizontal: 12,
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.light.primary,
  },
  countText: {
    width: 30,
    textAlign: 'right',
    color: Colors.light.onSurfaceVariant,
  },
  reviewsContainer: {
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  reviewItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.outlineVariant,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
});
