import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import io, { Socket } from 'socket.io-client';

const LOCATION_TASK_NAME = 'BACKGROUND_LOCATION_TASK';

// Shared socket instance
let socket: Socket | null = null;
let currentDriverId: string | null = null;
let currentAvailability: string = 'OFFLINE';

export const initSocket = (driverId: string) => {
  if (!socket) {
    // In a real app, use environment variables for backend URL
    socket = io('http://localhost:3001/drivers', {
      transports: ['websocket'],
    });
    currentDriverId = driverId;

    socket.on('connect', () => {
      console.log('Connected to drivers socket');
    });
  }
};

export const updateAvailabilityState = (availability: string) => {
  currentAvailability = availability;
};

// Define the background task globally
TaskManager.defineTask(LOCATION_TASK_NAME, ({ data, error }: any) => {
  if (error) {
    console.error('Background location task error:', error);
    return;
  }
  if (data) {
    const { locations } = data as { locations: Location.LocationObject[] };
    if (locations && locations.length > 0) {
      const { latitude, longitude, heading } = locations[0].coords;

      // Only emit if online or busy (not offline)
      if (socket && socket.connected && currentDriverId && currentAvailability !== 'OFFLINE') {
        socket.emit('updateLocation', {
          driverId: currentDriverId,
          lat: latitude,
          lng: longitude,
          bearing: heading || 0,
        });
      }
    }
  }
});

export const updateLocationTrackingConfig = async (availability: string) => {
  const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
  if (isRegistered) {
    await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
  }

  // Battery optimization strategy
  // - active (ON_DELIVERY, BUSY): High accuracy, 5 seconds
  // - idle (ONLINE): Balanced accuracy, 15 seconds
  // - offline (OFFLINE): Don't track
  
  if (availability === 'OFFLINE') {
    return;
  }

  const isActive = availability === 'ON_DELIVERY' || availability === 'BUSY';
  
  await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
    accuracy: isActive ? Location.Accuracy.High : Location.Accuracy.Balanced,
    timeInterval: isActive ? 5000 : 15000,
    distanceInterval: isActive ? 5 : 20,
    deferredUpdatesInterval: isActive ? 5000 : 15000,
    showsBackgroundLocationIndicator: true,
    foregroundService: {
      notificationTitle: "FoodDash Driver",
      notificationBody: isActive ? "Active Delivery in progress" : "Online and waiting for orders",
      notificationColor: "#00cc66",
    }
  });
};

export const startLocationTracking = async (availability: string = 'ONLINE') => {
  const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
  if (foregroundStatus !== 'granted') {
    console.log('Foreground location permission denied');
    return false;
  }

  const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
  if (backgroundStatus !== 'granted') {
    console.log('Background location permission denied');
    return false;
  }

  await updateLocationTrackingConfig(availability);
  return true;
};

export const stopLocationTracking = async () => {
  const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
  if (isRegistered) {
    await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
  }
};
