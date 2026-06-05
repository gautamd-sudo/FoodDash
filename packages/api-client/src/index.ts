import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { Order, OrderStatus, OrderTimelineEvent, Restaurant, MenuItem, User, AuthResponse, AuthTokens, Address, Notification, RestaurantAnalytics, Driver, DriverAvailabilityStatus, DeliveryAnalytics } from '@fooddash/types';

export class ApiClient {
  private api: AxiosInstance;
  private accessToken: string | null = null;
  private refreshTokenValue: string | null = null;

  constructor(baseUrl: string) {
    this.api = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        if (this.accessToken && config.headers) {
          config.headers.Authorization = `Bearer ${this.accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
        
        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            if (!this.refreshTokenValue) {
              throw new Error('No refresh token available');
            }
            // Use base axios to avoid interceptor loop
            const response = await axios.post<AuthTokens>(`${baseUrl}/api/auth/refresh`, {
              refreshToken: this.refreshTokenValue
            });
            const { accessToken, refreshToken } = response.data;
            this.setTokens(accessToken, refreshToken);
            
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            }
            return this.api(originalRequest);
          } catch (refreshError) {
            this.clearTokens();
            return Promise.reject(refreshError);
          }
        }
        return Promise.reject(error);
      }
    );
  }

  setToken(token: string) {
    this.accessToken = token;
  }
  
  setTokens(accessToken: string, refreshToken: string) {
    this.accessToken = accessToken;
    this.refreshTokenValue = refreshToken;
  }

  clearToken() {
    this.accessToken = null;
    this.refreshTokenValue = null;
  }
  
  clearTokens() {
    this.accessToken = null;
    this.refreshTokenValue = null;
  }

  // Auth operations
  async login(payload: unknown): Promise<AuthResponse> {
    const { data } = await this.api.post<AuthResponse>('/api/auth/login', payload);
    return data;
  }

  async register(payload: unknown): Promise<AuthResponse> {
    const { data } = await this.api.post<AuthResponse>('/api/auth/register', payload);
    return data;
  }
  
  async logout(): Promise<void> {
    await this.api.post('/api/auth/logout');
    this.clearTokens();
  }
  
  async refreshToken(): Promise<AuthTokens> {
    const { data } = await this.api.post<AuthTokens>('/api/auth/refresh', {
      refreshToken: this.refreshTokenValue
    });
    return data;
  }
  // User operations
  async getProfile(): Promise<User> {
    const { data } = await this.api.get<User>('/api/users/profile');
    return data;
  }

  async updateProfile(payload: Partial<User>): Promise<User> {
    const { data } = await this.api.patch<User>('/api/users/profile', payload);
    return data;
  }

  async changePassword(payload: any): Promise<{ message: string }> {
    const { data } = await this.api.patch<{ message: string }>('/api/users/password', payload);
    return data;
  }

  // Address operations
  async getAddresses(): Promise<Address[]> {
    const { data } = await this.api.get<Address[]>('/api/users/addresses');
    return data;
  }

  async getAddressById(id: string): Promise<Address> {
    const { data } = await this.api.get<Address>(`/api/users/addresses/${id}`);
    return data;
  }

  async createAddress(payload: Omit<Address, 'id'>): Promise<Address> {
    const { data } = await this.api.post<Address>('/api/users/addresses', payload);
    return data;
  }

  async updateAddress(id: string, payload: Partial<Address>): Promise<Address> {
    const { data } = await this.api.patch<Address>(`/api/users/addresses/${id}`, payload);
    return data;
  }

  async deleteAddress(id: string): Promise<void> {
    await this.api.delete(`/api/users/addresses/${id}`);
  }

  // Customer operations
  async getHomeData(lat: number, lng: number): Promise<{ restaurants: Restaurant[] }> {
    const { data } = await this.api.get<{ restaurants: Restaurant[] }>(`/api/customer/home?lat=${lat}&lng=${lng}`);
    return data;
  }

  async globalSearch(params: {
    query?: string;
    lat?: number;
    lng?: number;
    radiusKm?: number;
    cuisine?: string;
    sortBy?: 'relevance' | 'rating' | 'distance' | 'deliveryFee';
    limit?: number;
    skip?: number;
  }): Promise<{ restaurants: Restaurant[]; menuItems: MenuItem[]; totalRestaurants: number; totalMenuItems: number }> {
    const queryParams = new URLSearchParams();
    if (params.query) queryParams.append('query', params.query);
    if (params.lat) queryParams.append('lat', params.lat.toString());
    if (params.lng) queryParams.append('lng', params.lng.toString());
    if (params.radiusKm) queryParams.append('radiusKm', params.radiusKm.toString());
    if (params.cuisine) queryParams.append('cuisine', params.cuisine);
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.skip) queryParams.append('skip', params.skip.toString());

    const { data } = await this.api.get(`/api/search?${queryParams.toString()}`);
    return data;
  }

  async getRestaurantDetails(
    id: string,
  ): Promise<{ restaurant: Restaurant; menuItems: MenuItem[] }> {
    const { data } = await this.api.get<{ restaurant: Restaurant; menuItems: MenuItem[] }>(
      `/api/customer/restaurants/${id}`,
    );
    return data;
  }

  async createOrder(payload: unknown): Promise<Order> {
    const { data } = await this.api.post<Order>('/api/customer/orders', payload);
    return data;
  }

  async getOrders(params?: { page?: number; limit?: number; type?: 'current' | 'past'; search?: string }): Promise<{ orders: Order[]; total: number; page: number; limit: number }> {
    const { data } = await this.api.get<{ orders: Order[]; total: number; page: number; limit: number }>('/api/customer/orders', { params });
    return data;
  }

  async getOrderById(orderId: string): Promise<Order> {
    const { data } = await this.api.get<Order>(`/api/orders/${orderId}`);
    return data;
  }

  async reorder(orderId: string): Promise<Order> {
    const { data } = await this.api.post<Order>(`/api/customer/orders/${orderId}/reorder`);
    return data;
  }

  async getOrderTimeline(orderId: string): Promise<OrderTimelineEvent[]> {
    const { data } = await this.api.get<OrderTimelineEvent[]>(`/api/timeline/${orderId}`);
    return data;
  }

  // Cart operations
  async getCart(): Promise<any> {
    const { data } = await this.api.get('/api/customer/cart');
    return data;
  }

  async addToCart(payload: any): Promise<any> {
    const { data } = await this.api.post('/api/customer/cart/items', payload);
    return data;
  }

  async updateCartItem(itemId: string, payload: any): Promise<any> {
    const { data } = await this.api.patch(`/api/customer/cart/items/${itemId}`, payload);
    return data;
  }

  async removeCartItem(itemId: string): Promise<any> {
    const { data } = await this.api.delete(`/api/customer/cart/items/${itemId}`);
    return data;
  }

  async clearCart(): Promise<any> {
    const { data } = await this.api.delete('/api/customer/cart');
    return data;
  }

  // Driver operations
  async getDriverProfile(): Promise<Driver> {
    const { data } = await this.api.get<{ data: Driver }>('/api/drivers/profile');
    return data.data || data;
  }

  async registerDriverProfile(payload: any): Promise<Driver> {
    const { data } = await this.api.post<{ data: Driver }>('/api/drivers/register', payload);
    return data.data || data;
  }

  async updateDriverAvailability(availability: DriverAvailabilityStatus): Promise<Driver> {
    const { data } = await this.api.patch<{ data: Driver }>('/api/drivers/availability', { availability });
    return data.data || data;
  }

  async updateDriverLocation(lat: number, lng: number): Promise<Driver> {
    const { data } = await this.api.patch<{ data: Driver }>('/api/drivers/location', { lat, lng });
    return data.data || data;
  }

  // Restaurant operations
  async getActiveOrders(): Promise<Order[]> {
    const { data } = await this.api.get<Order[]>('/api/restaurant/orders/active');
    return data;
  }

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
    const { data } = await this.api.patch<Order>(`/api/restaurant/orders/${orderId}/status`, { status });
    return data;
  }

  // Admin operations
  async getGlobalMetrics(): Promise<unknown> {
    const { data } = await this.api.get<unknown>('/api/admin/metrics');
    return data;
  }

  // Checkout operations
  async previewCheckout(payload: any): Promise<{
    subtotal: number;
    taxes: number;
    deliveryFee: number;
    discount: number;
    total: number;
  }> {
    const { data } = await this.api.post<{
      subtotal: number;
      taxes: number;
      deliveryFee: number;
      discount: number;
      total: number;
    }>('/api/customer/checkout/preview', payload);
    return data;
  }

  // Notification operations
  async getNotifications(): Promise<Notification[]> {
    const { data } = await this.api.get<Notification[]>('/api/notifications');
    return data;
  }

  async markNotificationRead(id: string): Promise<Notification> {
    const { data } = await this.api.patch<Notification>(`/api/notifications/${id}/read`);
    return data;
  }

  // Analytics operations
  async getRestaurantAnalytics(): Promise<RestaurantAnalytics> {
    const { data } = await this.api.get<RestaurantAnalytics>('/api/analytics/restaurant');
    return data;
  }

  async getDeliveryAnalytics(): Promise<DeliveryAnalytics> {
    const { data } = await this.api.get<DeliveryAnalytics>('/api/analytics/delivery');
    return data;
  }

  // Recommendations operations
  async getPopularRestaurants(lat?: number, lng?: number, limit = 10): Promise<any[]> {
    const query = new URLSearchParams();
    if (lat) query.append('lat', lat.toString());
    if (lng) query.append('lng', lng.toString());
    query.append('limit', limit.toString());
    const { data } = await this.api.get<any[]>(`/api/recommendations/popular/restaurants?${query.toString()}`);
    return data;
  }

  async getTrendingDishes(restaurantId?: string, limit = 10): Promise<any[]> {
    const query = new URLSearchParams();
    if (restaurantId) query.append('restaurantId', restaurantId);
    query.append('limit', limit.toString());
    const { data } = await this.api.get<any[]>(`/api/recommendations/trending/dishes?${query.toString()}`);
    return data;
  }

  async getFrequentlyOrderedTogether(menuItemId: string): Promise<any[]> {
    const { data } = await this.api.get<any[]>(`/api/recommendations/frequently-bought-together/${menuItemId}`);
    return data;
  }

  async getPersonalizedRecommendations(lat?: number, lng?: number, limit = 10): Promise<any[]> {
    const query = new URLSearchParams();
    if (lat) query.append('lat', lat.toString());
    if (lng) query.append('lng', lng.toString());
    query.append('limit', limit.toString());
    const { data } = await this.api.get<any[]>(`/api/recommendations/personalized?${query.toString()}`);
    return data;
  }
}
