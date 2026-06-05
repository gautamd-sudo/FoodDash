import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { H2, H3, Body, Button, Colors } from '@fooddash/ui';
import { useSubmitRatingMutation } from '../../store/api/ratingsApi';

const StarRating = ({ rating, onRatingChange }: { rating: number, onRatingChange: (r: number) => void }) => {
  return (
    <View style={styles.starContainer}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => onRatingChange(star)} style={styles.starButton}>
          <H2 style={{ color: star <= rating ? Colors.light.primary : Colors.light.outlineVariant }}>
            ★
          </H2>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default function RateOrderScreen({ route, navigation }: any) {
  const { order } = route.params; // Expect order object
  
  const [restaurantScore, setRestaurantScore] = useState(0);
  const [restaurantComment, setRestaurantComment] = useState('');
  
  const [driverScore, setDriverScore] = useState(0);
  const [driverComment, setDriverComment] = useState('');

  const [submitRating, { isLoading }] = useSubmitRatingMutation();

  const handleSubmit = async () => {
    if (!restaurantScore) {
      Alert.alert('Error', 'Please rate the restaurant');
      return;
    }

    try {
      // Submit restaurant rating
      await submitRating({
        orderId: order._id,
        targetType: 'RESTAURANT',
        targetId: typeof order.restaurantId === 'string' ? order.restaurantId : order.restaurantId._id,
        score: restaurantScore,
        comment: restaurantComment
      }).unwrap();

      // Submit driver rating if applicable
      if (order.driverId && driverScore > 0) {
        await submitRating({
          orderId: order._id,
          targetType: 'DRIVER',
          targetId: typeof order.driverId === 'string' ? order.driverId : order.driverId._id,
          score: driverScore,
          comment: driverComment
        }).unwrap();
      }

      Alert.alert('Success', 'Thank you for your feedback!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error: any) {
      Alert.alert('Error', error?.data?.message || 'Failed to submit rating');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <H3 style={styles.sectionTitle}>Rate your food from {order.restaurant?.name || 'the restaurant'}</H3>
          <StarRating rating={restaurantScore} onRatingChange={setRestaurantScore} />
          <TextInput
            style={styles.input}
            placeholder="Add a comment... (optional)"
            value={restaurantComment}
            onChangeText={setRestaurantComment}
            multiline
            numberOfLines={4}
          />
        </View>

        {order.driverId && (
          <View style={styles.section}>
            <H3 style={styles.sectionTitle}>Rate your driver {order.driver?.firstName || ''}</H3>
            <StarRating rating={driverScore} onRatingChange={setDriverScore} />
            <TextInput
              style={styles.input}
              placeholder="Add a comment... (optional)"
              value={driverComment}
              onChangeText={setDriverComment}
              multiline
              numberOfLines={4}
            />
          </View>
        )}

      </ScrollView>
      <View style={styles.footer}>
        <Button variant="primary" size="lg" onPress={handleSubmit} loading={isLoading}>
          Submit Feedback
        </Button>
      </View>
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
  section: {
    marginBottom: 32,
    backgroundColor: Colors.light.surfaceContainerLowest,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  starContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  starButton: {
    padding: 8,
  },
  input: {
    backgroundColor: Colors.light.surfaceContainerLow,
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.light.outlineVariant,
    backgroundColor: Colors.light.surfaceContainerLowest,
  }
});
