import React, { useState, useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { GoogleMap, Marker, DirectionsRenderer, useJsApiLoader } from '@react-google-maps/api';

const GOOGLE_MAPS_API_KEY = 'mock_api_key_for_dev';

const containerStyle = {
  width: '100%',
  height: '300px'
};

const defaultCenter = {
  lat: 40.7128,
  lng: -74.0060
};

interface OrderMapProps {
  restaurantLocation?: { lat: number, lng: number };
  customerLocation?: { lat: number, lng: number };
  driverLocation?: { lat: number, lng: number };
}

export const OrderMap: React.FC<OrderMapProps> = ({ restaurantLocation, customerLocation, driverLocation }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAPS_API_KEY
  });

  const [directionsResponse, _setDirectionsResponse] = useState<any>(null);

  useEffect(() => {
    // Only calculate route if we have a destination (customer) and an origin (driver or restaurant)
    // But since this is a mock and Directions API will fail with a fake key, we'll just show markers.
  }, [restaurantLocation, customerLocation, driverLocation]);

  if (!isLoaded) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px' }}>
        <CircularProgress />
      </Box>
    );
  }

  // Determine center based on available points
  const center = driverLocation || restaurantLocation || customerLocation || defaultCenter;

  return (
    <Box sx={{ mt: 2, mb: 2, borderRadius: 2, overflow: 'hidden', border: '1px solid #e0e0e0' }}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={13}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
        }}
      >
        {restaurantLocation && (
          <Marker 
            position={restaurantLocation} 
            label="R"
            title="Restaurant"
          />
        )}
        
        {customerLocation && (
          <Marker 
            position={customerLocation} 
            label="C"
            title="Customer"
          />
        )}

        {driverLocation && (
          <Marker 
            position={driverLocation} 
            label="D"
            title="Driver"
            icon={{
              url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
            }}
          />
        )}

        {/* If we had a real API key, we would conditionally render DirectionsRenderer here */}
        {directionsResponse && (
          <DirectionsRenderer directions={directionsResponse} />
        )}
      </GoogleMap>
    </Box>
  );
};
