import { Order, OrderStatus, Restaurant, MenuItem, User } from '@fooddash/types';

export class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers);
    headers.set('Content-Type', 'application/json');
    if (this.token) {
      headers.set('Authorization', `Bearer ${this.token}`);
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  }

  // Auth operations
  async login(payload: unknown): Promise<{ token: string; user: User }> {
    return this.request<{ token: string; user: User }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async signup(payload: unknown): Promise<{ token: string; user: User }> {
    return this.request<{ token: string; user: User }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // Customer operations
  async getHomeData(lat: number, lng: number): Promise<{ restaurants: Restaurant[] }> {
    return this.request<{ restaurants: Restaurant[] }>(`/api/customer/home?lat=${lat}&lng=${lng}`);
  }

  async searchRestaurants(query: string): Promise<Restaurant[]> {
    return this.request<Restaurant[]>(`/api/customer/search?query=${encodeURIComponent(query)}`);
  }

  async getRestaurantDetails(
    id: string,
  ): Promise<{ restaurant: Restaurant; menuItems: MenuItem[] }> {
    return this.request<{ restaurant: Restaurant; menuItems: MenuItem[] }>(
      `/api/customer/restaurants/${id}`,
    );
  }

  async createOrder(payload: unknown): Promise<Order> {
    return this.request<Order>('/api/customer/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  // Driver operations
  async updateDriverStatus(isOnline: boolean): Promise<{ success: boolean }> {
    return this.request<{ success: boolean }>('/api/driver/status', {
      method: 'POST',
      body: JSON.stringify({ isOnline }),
    });
  }

  async updateDriverLocation(lat: number, lng: number): Promise<{ success: boolean }> {
    return this.request<{ success: boolean }>('/api/driver/location', {
      method: 'POST',
      body: JSON.stringify({ lat, lng }),
    });
  }

  // Restaurant operations
  async getActiveOrders(): Promise<Order[]> {
    return this.request<Order[]>('/api/restaurant/orders/active');
  }

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
    return this.request<Order>(`/api/restaurant/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Admin operations
  async getGlobalMetrics(): Promise<unknown> {
    return this.request<unknown>('/api/admin/metrics');
  }
}
