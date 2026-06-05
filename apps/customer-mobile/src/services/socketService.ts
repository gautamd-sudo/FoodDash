import { io, Socket } from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

class SocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();

  async connect() {
    if (this.socket?.connected) return;

    const token = await AsyncStorage.getItem('@auth_token');
    if (!token) return;

    // Use localhost or your backend IP depending on environment
    const backendUrl = Platform.OS === 'web' ? 'http://localhost:3001' : 'http://10.0.2.2:3001';

    this.socket = io(backendUrl, {
      auth: { token },
      transports: ['websocket', 'polling'],
    });

    this.socket.on('connect', () => {
      console.log('Customer Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Customer Socket disconnected');
    });

    // Forward events to listeners
    const forwardEvent = (event: string) => {
      this.socket?.on(event, (data) => {
        const eventListeners = this.listeners.get(event) || [];
        eventListeners.forEach(cb => cb(data));
      });
    };

    forwardEvent('orderStatusUpdated');
    forwardEvent('ORDER_ASSIGNED');
    forwardEvent('ORDER_ACCEPTED');
    forwardEvent('ORDER_PICKED_UP');
    forwardEvent('ORDER_DELIVERED');
    forwardEvent('DRIVER_LOCATION_UPDATED');
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  subscribe(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)?.push(callback);
    return () => this.unsubscribe(event, callback);
  }

  unsubscribe(event: string, callback: Function) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      this.listeners.set(event, eventListeners.filter(cb => cb !== callback));
    }
  }
}

export const socketService = new SocketService();
