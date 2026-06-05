import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, Platform, Text } from 'react-native';
import { H2, Body, Button, Caption, Colors } from '@fooddash/ui';
import { useAppSelector } from '../../store';
import MapView, { Marker } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';

const GOOGLE_MAPS_APIKEY = "mock_api_key_for_dev";

export default function NavigationScreen({ navigation }: any) {
  const activeOrder = useAppSelector((state: any) => state.orders.activeOrder);
  const [etaInfo, setEtaInfo] = useState<{ distance: string; duration: string }>({
    distance: '0 miles',
    duration: '0 mins',
  });

  const [driverLocation, setDriverLocation] = useState({ lat: 40.7100, lng: -74.0040 });
  
  const restaurantLocation = { lat: 40.7128, lng: -74.0060 };
  const customerLocation = activeOrder?.deliveryAddress?.lat 
    ? { lat: activeOrder.deliveryAddress.lat, lng: activeOrder.deliveryAddress.lng } 
    : { lat: 40.7180, lng: -74.0100 };

  const isHeadingToRestaurant = activeOrder?.status === 'ACCEPTED';
  const destination = isHeadingToRestaurant ? restaurantLocation : customerLocation;

  const renderMockMap = () => (
    <View style={styles.mapContainer}>
      <View style={styles.gridLineH1} />
      <View style={styles.gridLineH2} />
      <View style={styles.gridLineV1} />
      <View style={styles.gridLineV2} />
      <View style={styles.routeLine} />
      <View style={[styles.marker, styles.driverMarker]}><Text style={{fontSize: 24}}>🚗</Text></View>
      <View style={[styles.marker, styles.merchantMarker]}><Text style={{fontSize: 24}}>🏪</Text></View>
    </View>
  );

  const renderRealMap = () => {
    if (Platform.OS === 'web') return renderMockMap();

    return (
      <MapView
        style={styles.mapContainer}
        initialRegion={{
          latitude: driverLocation.lat,
          longitude: driverLocation.lng,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
      >
        <Marker coordinate={{ latitude: driverLocation.lat, longitude: driverLocation.lng }} title="You" pinColor="blue" />
        <Marker coordinate={{ latitude: destination.lat, longitude: destination.lng }} title="Destination" pinColor="red" />
        
        <MapViewDirections
          origin={{ latitude: driverLocation.lat, longitude: driverLocation.lng }}
          destination={{ latitude: destination.lat, longitude: destination.lng }}
          apikey={GOOGLE_MAPS_APIKEY}
          strokeWidth={5}
          strokeColor={Colors.light.primary}
          optimizeWaypoints={true}
          onReady={(result) => {
            // Distance is in km. Convert to miles if preferred
            const distInMiles = (result.distance * 0.621371).toFixed(1);
            const durationInMins = Math.ceil(result.duration);
            setEtaInfo({
              distance: `${distInMiles} miles`,
              duration: `${durationInMins} mins`
            });
          }}
        />
      </MapView>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderRealMap()}

      {/* Floating Header */}
      <View style={styles.floatingHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Body style={{ fontSize: 18, color: Colors.light.onSurface }}>←</Body>
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Caption style={{ color: Colors.light.primary, fontWeight: 'bold' }}>NAVIGATION</Caption>
          <H2 style={styles.directionTitle}>
            {isHeadingToRestaurant ? 'Head to Restaurant' : 'Head to Delivery Location'}
          </H2>
        </View>
      </View>

      {/* Floating Navigation Card at the Bottom */}
      <View style={styles.bottomCardContainer}>
        <View
          style={[
            styles.navCard,
            {
              backgroundColor: Colors.light.surfaceContainerLowest,
              borderColor: Colors.light.outlineVariant,
            },
          ]}
        >
          <View style={styles.navInfoRow}>
            <View>
              <H2 style={{ fontWeight: 'bold', color: Colors.light.onSurface }}>{etaInfo.duration}</H2>
              <Body style={{ color: Colors.light.onSurfaceVariant }}>{etaInfo.distance} • Now</Body>
            </View>
            <View style={styles.speedBadge}>
              <Caption style={{ color: Colors.light.primary, fontWeight: 'bold' }}>25 mph</Caption>
            </View>
          </View>

          <View style={styles.divider} />

          <Body style={{ color: Colors.light.onSurface, fontWeight: '500' }}>
            {isHeadingToRestaurant
              ? `Pickup: ${activeOrder?.restaurant?.name || 'Restaurant'}`
              : `Drop-off: ${activeOrder?.deliveryAddress?.line1 || 'Customer Address'}`}
          </Body>

          <Button
            onPress={() => navigation.navigate('ActiveDelivery')}
            variant="primary"
            size="lg"
            style={{ marginTop: 16 }}
          >
            Show Tasks Details
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e4f2e6', // Soft map-like light green backdrop
  },
  mapContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#e6f0e9',
    overflow: 'hidden',
  },
  gridLineH1: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '30%',
    height: 40,
    backgroundColor: '#ffffff',
  },
  gridLineH2: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '70%',
    height: 40,
    backgroundColor: '#ffffff',
  },
  gridLineV1: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '25%',
    width: 40,
    backgroundColor: '#ffffff',
  },
  gridLineV2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '75%',
    width: 40,
    backgroundColor: '#ffffff',
  },
  routeLine: {
    position: 'absolute',
    top: '30%',
    left: '25%',
    width: '50%',
    height: 8,
    backgroundColor: '#00cc66',
    borderRadius: 4,
    transform: [{ rotate: '45deg' }],
  },
  marker: {
    position: 'absolute',
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverMarker: {
    top: '45%',
    left: '45%',
  },
  merchantMarker: {
    top: '25%',
    left: '20%',
  },
  customerMarker: {
    top: '65%',
    left: '70%',
  },
  floatingHeader: {
    position: 'absolute',
    top: 48,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#eeeef0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  directionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.light.onSurface,
  },
  bottomCardContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  navCard: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 0.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  navInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  speedBadge: {
    backgroundColor: 'rgba(0, 109, 52, 0.1)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  divider: {
    height: 0.5,
    backgroundColor: Colors.light.outlineVariant,
    marginVertical: 16,
  },
});
