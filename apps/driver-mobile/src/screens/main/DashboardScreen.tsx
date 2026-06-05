import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, Switch, Alert } from 'react-native';
import { H2, H3, Body, Caption, Button, Colors } from '@fooddash/ui';
import { useAppSelector, useAppDispatch } from '../../store';
import { updateDriverAvailability } from '../../store/slices/driverProfileSlice';
import { acceptOrder } from '../../store/slices/ordersSlice';
import { DriverAvailabilityStatus } from '@fooddash/types';
import { initSocket, updateAvailabilityState, updateLocationTrackingConfig, startLocationTracking, stopLocationTracking } from '../../services/locationService';

export default function DashboardScreen({ navigation }: any) {
  const profile = useAppSelector((state) => state.driverProfile.profile);
  const availability = profile?.availability || 'OFFLINE';
  const isOnline = availability === 'ONLINE' || availability === 'BUSY';
  
  const activeOrder = useAppSelector((state) => state.orders.activeOrder);
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  // Initialize socket and location tracking based on profile
  useEffect(() => {
    if (profile?.id) {
      initSocket(profile.id);
      updateAvailabilityState(availability);
      
      if (availability !== 'OFFLINE') {
        startLocationTracking(availability);
      } else {
        stopLocationTracking();
      }
    }
  }, [profile?.id, availability]);

  // State to simulate incoming delivery request overlay on dashboard
  const [incomingOffer, setIncomingOffer] = useState<any>(null);

  const handleToggleOnline = async (value: boolean) => {
    try {
      const newAvailability = value ? 'ONLINE' : 'OFFLINE';
      await dispatch(updateDriverAvailability(newAvailability)).unwrap();
      
      if (!value) {
        setIncomingOffer(null);
      }
    } catch (e) {
      Alert.alert('Status Update Failed', String(e));
    }
  };

  const simulateOffer = () => {
    setIncomingOffer({
      id: 'FD-8921',
      restaurantName: 'Burger King Express',
      restaurantAddress: '555 Market St, San Francisco, CA',
      customerAddress: '123 Pine St, San Francisco, CA',
      estimatedEarnings: 1250, // $12.50
      deliveryDistance: '2.4 miles',
      itemsSummary: '1x Whopper Meal, 1x Onion Rings',
    });
  };

  const handleAcceptRequest = async () => {
    if (incomingOffer) {
      await dispatch(updateDriverAvailability('ON_DELIVERY')).unwrap();
      dispatch(
        acceptOrder({
          id: incomingOffer.id,
          customerId: 'cust-101',
          restaurantId: 'rest-1',
          items: [],
          status: 'ACCEPTED',
          subtotal: 1800,
          deliveryFee: 1050,
          tipAmount: 200,
          discountAmount: 0,
          total: 1250,
          deliveryAddress: incomingOffer.customerAddress,
          paymentMethod: 'CARD',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
      );
      setIncomingOffer(null);
      navigation.navigate('ActiveDelivery');
    }
  };

  const handleDeclineRequest = () => {
    setIncomingOffer(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <View style={[styles.avatarCircle, { borderColor: Colors.light.primaryContainer }]}>
            <Body style={{ fontSize: 20 }}>👤</Body>
          </View>
          <View>
            <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
              {user?.name || 'Driver'}
            </H3>
            <Caption style={{ color: Colors.light.onSurfaceVariant }}>Driver Portal</Caption>
          </View>
        </View>

        {/* Online status switch */}
        <View style={styles.statusSwitch}>
          <Body
            style={[
              styles.statusText,
              { color: availability === 'ONLINE' ? Colors.light.primary : (availability === 'BUSY' ? Colors.light.error : Colors.light.onSurfaceVariant) },
            ]}
          >
            {availability}
          </Body>
          <Switch
            value={isOnline}
            onValueChange={handleToggleOnline}
            trackColor={{ true: Colors.light.primaryContainer, false: Colors.light.outlineVariant }}
            thumbColor={isOnline ? Colors.light.primary : '#ffffff'}
          />
        </View>
      </View>

      {/* Main Map Background Area */}
      <View style={styles.mapArea}>
        {/* Grids representing roads */}
        <View
          style={[styles.roadH, { top: '30%', backgroundColor: isOnline ? '#ffffff' : '#e6e6e9' }]}
        />
        <View
          style={[styles.roadH, { top: '70%', backgroundColor: isOnline ? '#ffffff' : '#e6e6e9' }]}
        />
        <View
          style={[styles.roadV, { left: '30%', backgroundColor: isOnline ? '#ffffff' : '#e6e6e9' }]}
        />
        <View
          style={[styles.roadV, { left: '70%', backgroundColor: isOnline ? '#ffffff' : '#e6e6e9' }]}
        />

        {isOnline && (
          <>
            {/* Glowing demand hotspots */}
            <View style={styles.hotspotGreen} />
            <View style={styles.hotspotOrange} />
            {/* Driver icon on the road */}
            <View style={styles.driverCar}>
              <Body style={{ fontSize: 28 }}>🚗</Body>
            </View>
          </>
        )}

        {/* Gray overlay when offline */}
        {!isOnline && <View style={styles.offlineOverlay} />}

        {/* Today's Stats Bento Overlay (Top-Right) */}
        {isOnline && !activeOrder && !incomingOffer && (
          <View
            style={[
              styles.statsFloatingCard,
              {
                backgroundColor: Colors.light.surfaceContainerLowest,
                borderColor: Colors.light.outlineVariant,
              },
            ]}
          >
            <Caption style={{ color: Colors.light.onSurfaceVariant }}>TODAY</Caption>
            <H3 style={{ fontWeight: 'bold', color: Colors.light.primary }}>$142.50</H3>
            <View style={styles.statsLabelBadge}>
              <Caption style={{ color: Colors.light.onPrimary, fontWeight: 'bold', fontSize: 10 }}>
                8 Trips
              </Caption>
            </View>
          </View>
        )}

        {/* Center UI based on state */}
        {!isOnline ? (
          <View
            style={[
              styles.offlineContentCard,
              {
                backgroundColor: Colors.light.surfaceContainerLowest,
                borderColor: Colors.light.outlineVariant,
              },
            ]}
          >
            <Body style={{ fontSize: 48, marginBottom: 12 }}>📴</Body>
            <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>You are Offline</H3>
            <Body
              style={{
                color: Colors.light.onSurfaceVariant,
                textAlign: 'center',
                marginVertical: 8,
              }}
            >
              Go online to receive delivery requests and start earning.
            </Body>
            <Button
              onPress={() => handleToggleOnline(true)}
              variant="primary"
              size="lg"
              style={{ marginTop: 8, width: '100%' }}
            >
              Go Online
            </Button>
          </View>
        ) : activeOrder ? (
          <View
            style={[
              styles.activeOrderCard,
              {
                backgroundColor: Colors.light.surfaceContainerLowest,
                borderColor: Colors.light.primary,
              },
            ]}
          >
            <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>
              Active Order In Progress
            </H3>
            <Body style={{ color: Colors.light.onSurfaceVariant, marginTop: 4 }}>
              ID: {activeOrder.id}
            </Body>
            <Button
              onPress={() => navigation.navigate('ActiveDelivery')}
              variant="primary"
              size="lg"
              style={{ marginTop: 16 }}
            >
              Resume Delivery Tasks
            </Button>
          </View>
        ) : incomingOffer ? (
          /* Incoming Request Modal Card */
          <View
            style={[
              styles.requestModalCard,
              {
                backgroundColor: Colors.light.background,
                borderColor: Colors.light.primaryContainer,
              },
            ]}
          >
            <View style={styles.requestTimerBar} />
            <View style={styles.requestContent}>
              <View style={styles.badgeRow}>
                <View
                  style={[styles.offerBadge, { backgroundColor: Colors.light.secondaryContainer }]}
                >
                  <Caption style={{ color: '#ffffff', fontWeight: 'bold' }}>NEW REQUEST</Caption>
                </View>
                <H2 style={{ fontWeight: 'bold', color: Colors.light.primary }}>$12.50</H2>
              </View>

              <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginTop: 8 }}>
                {incomingOffer.restaurantName}
              </H3>
              <Caption style={{ color: Colors.light.onSurfaceVariant }}>
                2.4 miles away • Est. 22 mins
              </Caption>

              <View style={styles.routePoints}>
                <View style={styles.pointRow}>
                  <Body style={{ fontSize: 16, marginRight: 8 }}>🏪</Body>
                  <Body style={{ color: Colors.light.onSurface }}>Pickup: Market St.</Body>
                </View>
                <View style={styles.routeLineDot} />
                <View style={styles.pointRow}>
                  <Body style={{ fontSize: 16, marginRight: 8 }}>📍</Body>
                  <Body style={{ color: Colors.light.onSurface }}>Drop-off: 5th Ave.</Body>
                </View>
              </View>

              <View style={styles.actionButtons}>
                <Button
                  onPress={handleDeclineRequest}
                  variant="outline"
                  style={{ flex: 1, marginRight: 12 }}
                >
                  Decline
                </Button>
                <Button onPress={handleAcceptRequest} variant="primary" style={{ flex: 2 }}>
                  Accept Request
                </Button>
              </View>
            </View>
          </View>
        ) : (
          /* Online Idle state with finding deliveries indicator */
          <View style={styles.onlineIdleContainer}>
            <View
              style={[
                styles.statusBanner,
                {
                  backgroundColor: Colors.light.surfaceContainerLowest,
                  borderColor: Colors.light.outlineVariant,
                },
              ]}
            >
              <View style={styles.findingIndicator}>
                <View style={styles.pulseDot} />
                <Body style={{ fontWeight: '600', color: Colors.light.onSurface }}>
                  Finding deliveries...
                </Body>
              </View>
              <Caption style={{ color: Colors.light.primary, marginTop: 4 }}>
                Head to Downtown for +$2.50 bonus
              </Caption>
            </View>

            <View style={styles.buttonsRow}>
              <Button onPress={simulateOffer} variant="primary" style={{ flex: 1, marginRight: 8 }}>
                Simulate Request
              </Button>
              <Button
                onPress={() => handleToggleOnline(false)}
                variant="secondary"
                style={{ flex: 1, backgroundColor: Colors.light.onSurface, color: '#ffffff' }}
              >
                Go Offline
              </Button>
            </View>
          </View>
        )}
      </View>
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
    backgroundColor: Colors.light.surfaceContainerLowest,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  statusSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    fontWeight: '600',
    fontSize: 14,
  },
  mapArea: {
    flex: 1,
    backgroundColor: '#eef3ef', // Soft green map color
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  roadH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 36,
  },
  roadV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 36,
  },
  hotspotGreen: {
    position: 'absolute',
    top: '25%',
    left: '20%',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(0, 204, 102, 0.15)',
  },
  hotspotOrange: {
    position: 'absolute',
    bottom: '25%',
    right: '20%',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(163, 56, 0, 0.1)',
  },
  driverCar: {
    position: 'absolute',
    top: '68%',
    left: '28%',
  },
  offlineOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  statsFloatingCard: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 12,
    borderRadius: 12,
    borderWidth: 0.5,
    alignItems: 'center',
    minWidth: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsLabelBadge: {
    backgroundColor: '#006d34',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 4,
  },
  offlineContentCard: {
    width: '85%',
    padding: 24,
    borderRadius: 20,
    borderWidth: 0.5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  activeOrderCard: {
    width: '85%',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  requestModalCard: {
    width: '90%',
    borderRadius: 24,
    borderWidth: 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  requestTimerBar: {
    height: 6,
    backgroundColor: '#006d34',
    width: '100%',
  },
  requestContent: {
    padding: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offerBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  routePoints: {
    backgroundColor: '#eeeef0',
    borderRadius: 12,
    padding: 12,
    marginVertical: 16,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeLineDot: {
    width: 2,
    height: 12,
    borderLeftWidth: 2,
    borderStyle: 'dotted',
    borderColor: '#6c7b6c',
    marginLeft: 8,
    marginVertical: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  onlineIdleContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    gap: 12,
  },
  statusBanner: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 0.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  findingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00cc66',
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 12,
  },
});
