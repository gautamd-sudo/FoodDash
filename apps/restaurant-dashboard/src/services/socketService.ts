import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();

  connect() {
    if (this.socket?.connected) return;

    const token = localStorage.getItem('token');
    if (!token) return;

    this.socket = io('http://localhost:3001', {
      auth: { token },
      transports: ['websocket', 'polling'],
    });

    this.socket.on('connect', () => {
      console.log('Restaurant Dashboard Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Restaurant Dashboard Socket disconnected');
    });

    const forwardEvent = (event: string) => {
      this.socket?.on(event, (data) => {
        const eventListeners = this.listeners.get(event) || [];
        eventListeners.forEach(cb => cb(data));
      });
    };

    forwardEvent('newOrder');
    forwardEvent('orderStatusUpdated');
    forwardEvent('ORDER_ASSIGNED');
    forwardEvent('DRIVER_LOCATION_UPDATED');
    forwardEvent('ORDER_PICKED_UP');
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
