import React, { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator, ScrollView, Platform, Text } from 'react-native';
import { H2, H3, Body, Caption, Button, Colors } from '@fooddash/ui';
import { useGetOrderTimelineQuery } from '../../store/api/ordersApi';
import { OrderStatus } from '@fooddash/types';
import { socketService } from '../../services/socketService';
let MapView: any = View;
let Marker: any = View;
let Polyline: any = View;
let MapViewDirections: any = View;

if (Platform.OS !== 'web') {
  const Maps = require('react-native-maps');
  MapView = Maps.default;
  Marker = Maps.Marker;
  Polyline = Maps.Polyline;
  MapViewDirections = require('react-native-maps-directions').default;
}
const GOOGLE_MAPS_APIKEY = "mock_api_key_for_dev";

const EXPECTED_TRACK: { status: OrderStatus; title: string }[] = [
  { status: 'PLACED', title: 'Order Placed' },
  { status: 'CONFIRMED', title: 'Restaurant Accepted' },
  { status: 'PREPARING', title: 'Preparing' },
  { status: 'READY_FOR_PICKUP', title: 'Ready For Pickup' },
  { status: 'ON_THE_WAY', title: 'Driver Assigned' },
  { status: 'DELIVERED', title: 'Delivered' },
];

export default function OrderTrackingScreen({ route, navigation }: any) {
  const { orderId } = route.params;
  const { data: timelineEvents, isLoading, isError, refetch } = useGetOrderTimelineQuery(orderId, {
    pollingInterval: 15000, 
  });

  const [driverLocation, setDriverLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    socketService.connect();

    const unsubs = [
      socketService.subscribe('orderStatusUpdated', () => refetch()),
      socketService.subscribe('ORDER_ACCEPTED', () => refetch()),
      socketService.subscribe('ORDER_ASSIGNED', () => refetch()),
      socketService.subscribe('ORDER_PICKED_UP', () => refetch()),
      socketService.subscribe('ORDER_DELIVERED', () => refetch()),
      socketService.subscribe('DRIVER_LOCATION_UPDATED', (data: any) => {
        if (data && data.location) {
          setDriverLocation({ lat: data.location.lat, lng: data.location.lng });
        }
      })
    ];

    return () => {
      unsubs.forEach(unsub => unsub());
    };
  }, [refetch]);

  const getEventForStatus = (status: OrderStatus) => {
    return timelineEvents?.find((event) => event.status === status);
  };

  const isCancelled = timelineEvents?.some((event) => event.status === 'CANCELLED');
  const isDelivered = timelineEvents?.some((event) => event.status === 'DELIVERED');

  const renderMockMap = () => {
    return (
      <View style={styles.mapContainer}>
        <View style={styles.mapBackground}>
          {/* Simulated Map Grid */}
          <View style={styles.gridLineV} />
          <View style={[styles.gridLineV, { left: '50%' }]} />
          <View style={[styles.gridLineV, { left: '75%' }]} />
          <View style={styles.gridLineH} />
          <View style={[styles.gridLineH, { top: '50%' }]} />
          <View style={[styles.gridLineH, { top: '75%' }]} />

          {/* Restaurant Pin */}
          <View style={[styles.pin, styles.restaurantPin]}>
            <Text style={styles.pinIcon}>🏪</Text>
          </View>
          
          {/* Destination Pin */}
          <View style={[styles.pin, styles.destinationPin]}>
            <Text style={styles.pinIcon}>📍</Text>
          </View>

          {/* Driver Pin */}
          {driverLocation ? (
            <View style={[styles.pin, styles.driverPin]}>
              <Text style={styles.pinIcon}>🚗</Text>
            </View>
          ) : (
            <View style={[styles.pin, styles.driverPin, { opacity: 0.5 }]}>
              <Text style={styles.pinIcon}>🚗</Text>
              <Caption style={styles.findingDriver}>Finding Driver...</Caption>
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderRealMap = () => {
    const restaurantLocation = { lat: 40.7128, lng: -74.0060 };
    const customerLocation = { lat: 40.7180, lng: -74.0100 };
    const currentDriverLocation = driverLocation || null;

    if (Platform.OS === 'web') {
      return renderMockMap();
    }

    return (
      <View style={styles.mapContainer}>
        <MapView
          style={styles.mapBackground}
          initialRegion={{
            latitude: restaurantLocation.lat,
            longitude: restaurantLocation.lng,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          <Marker 
            coordinate={{ latitude: restaurantLocation.lat, longitude: restaurantLocation.lng }} 
            title="Restaurant"
            pinColor="red"
          />
          <Marker 
            coordinate={{ latitude: customerLocation.lat, longitude: customerLocation.lng }} 
            title="Delivery Location"
            pinColor="green"
          />
          {currentDriverLocation && (
            <Marker 
              coordinate={{ latitude: currentDriverLocation.lat, longitude: currentDriverLocation.lng }} 
              title="Driver"
              pinColor="blue"
            />
          )}

          {currentDriverLocation ? (
            <MapViewDirections
              origin={{ latitude: currentDriverLocation.lat, longitude: currentDriverLocation.lng }}
              destination={{ latitude: customerLocation.lat, longitude: customerLocation.lng }}
              apikey={GOOGLE_MAPS_APIKEY}
              strokeWidth={4}
              strokeColor={Colors.light.primary}
            />
          ) : (
            <MapViewDirections
              origin={{ latitude: restaurantLocation.lat, longitude: restaurantLocation.lng }}
              destination={{ latitude: customerLocation.lat, longitude: customerLocation.lng }}
              apikey={GOOGLE_MAPS_APIKEY}
              strokeWidth={4}
              strokeColor="gray"
            />
          )}
        </MapView>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Back to Home */}
      <View style={styles.backBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('HomeTab')}>
          <Body style={{ color: Colors.light.primary, fontWeight: 'bold' }}>← Back to Home</Body>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.headerInfo}>
          <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>Tracking Order</H2>
          <Caption style={{ marginTop: 4, color: Colors.light.outline }}>ID: {orderId}</Caption>
        </View>

        {renderRealMap()}

        {/* ETA card */}
        {!isDelivered && !isCancelled && (
          <View style={[styles.etaCard, { backgroundColor: Colors.light.primaryContainer }]}>
            <H3 style={{ color: Colors.light.onPrimaryContainer, fontWeight: 'bold' }}>
              Estimated Arrival
            </H3>
            <H2 style={{ color: Colors.light.onPrimaryContainer, fontWeight: 'bold', marginTop: 8 }}>
              {driverLocation ? '10-15 mins' : 'Calculating...'}
            </H2>
          </View>
        )}

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.light.primary} />
          </View>
        ) : isError ? (
          <View style={styles.errorContainer}>
            <Body style={{ color: Colors.light.error }}>Failed to load timeline. Please try again.</Body>
          </View>
        ) : isCancelled ? (
          <View style={styles.cancelledContainer}>
            <H3 style={{ color: Colors.light.error, fontWeight: 'bold' }}>Order Cancelled</H3>
            <Body style={{ marginTop: 8, color: Colors.light.onSurfaceVariant, textAlign: 'center' }}>
              Your order has been cancelled. Please contact support for more information.
            </Body>
          </View>
        ) : (
          <ScrollView style={styles.progressSection} showsVerticalScrollIndicator={false}>
            <H3 style={{ fontWeight: 'bold', color: Colors.light.onSurface, marginBottom: 20 }}>
              Order Status
            </H3>
            {EXPECTED_TRACK.map((step, idx) => {
              const event = getEventForStatus(step.status);
              const isCompleted = !!event;
              
              const lastCompletedIndex = EXPECTED_TRACK.reduce((acc, curr, i) => {
                return getEventForStatus(curr.status) ? i : acc;
              }, -1);
              
              const isCurrent = idx === lastCompletedIndex;
              const isPastCurrent = idx > lastCompletedIndex;

              return (
                <View key={step.status} style={styles.stepRow}>
                  <View style={styles.indicatorWrapper}>
                    <View
                      style={[
                        styles.dot,
                        {
                          backgroundColor: isCompleted
                            ? Colors.light.primary
                            : Colors.light.surfaceContainerHigh,
                          borderColor: isCurrent ? Colors.light.primaryContainer : 'transparent',
                          borderWidth: isCurrent ? 4 : 0,
                        },
                      ]}
                    />
                    {idx < EXPECTED_TRACK.length - 1 && (
                      <View
                        style={[
                          styles.line,
                          {
                            backgroundColor:
                              !isPastCurrent && idx < lastCompletedIndex
                                ? Colors.light.primary
                                : Colors.light.surfaceContainerHigh,
                          },
                        ]}
                      />
                    )}
                  </View>
                  <View style={styles.stepText}>
                    <Body
                      style={{
                        fontWeight: isCurrent ? 'bold' : 'normal',
                        color: isCompleted ? Colors.light.onSurface : Colors.light.onSurfaceVariant,
                      }}
                    >
                      {step.title}
                    </Body>
                    {isCompleted && event?.timestamp && (
                      <Caption style={{ color: Colors.light.outline, marginTop: 2 }}>
                        {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Caption>
                    )}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        )}

        <Button
          onPress={() => navigation.navigate('HomeTab')}
          variant="outline"
          size="lg"
          style={{ marginTop: 16 }}
        >
          Explore More Restaurants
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
  backBar: {
    height: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.light.outlineVariant,
  },
  backBtn: {
    alignSelf: 'flex-start',
  },
  content: {
    padding: 24,
    flex: 1,
  },
  headerInfo: {
    marginBottom: 16,
  },
  mapContainer: {
    height: 180,
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#e5e9ea',
    borderWidth: 1,
    borderColor: Colors.light.outlineVariant,
  },
  mapBackground: {
    flex: 1,
    position: 'relative',
  },
  gridLineV: {
    position: 'absolute',
    width: 2,
    height: '100%',
    backgroundColor: '#d0d5d8',
    left: '25%',
  },
  gridLineH: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: '#d0d5d8',
    top: '25%',
  },
  pin: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    width: 32,
    height: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  pinIcon: {
    fontSize: 18,
  },
  restaurantPin: {
    top: '20%',
    left: '70%',
  },
  destinationPin: {
    top: '70%',
    left: '20%',
  },
  driverPin: {
    top: '45%',
    left: '45%',
    backgroundColor: Colors.light.primaryContainer,
  },
  findingDriver: {
    position: 'absolute',
    bottom: -20,
    width: 100,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  etaCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  progressSection: {
    flex: 1,
    paddingLeft: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 60,
  },
  indicatorWrapper: {
    alignItems: 'center',
    width: 24,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    zIndex: 1,
    marginTop: 2,
  },
  line: {
    width: 2,
    height: '100%',
    position: 'absolute',
    top: 18,
  },
  stepText: {
    marginLeft: 16,
    paddingBottom: 24,
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelledContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.light.errorContainer,
    borderRadius: 12,
  },
});
