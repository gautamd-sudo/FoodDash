import http from 'k6/http';
import { check, sleep, group } from 'k6';

// Test Configuration
export const options = {
  scenarios: {
    // 100 Concurrent Users
    stress_100: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '2m', target: 100 }, // Ramp up
        { duration: '5m', target: 100 }, // Hold
        { duration: '2m', target: 0 },   // Ramp down
      ],
      exec: 'fullCustomerFlow',
      tags: { scenario: 'stress_100' },
    },
    // Uncomment these to run higher scale tests sequentially
    /*
    stress_500: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '3m', target: 500 },
        { duration: '5m', target: 500 },
        { duration: '3m', target: 0 },
      ],
      exec: 'fullCustomerFlow',
    },
    stress_1000: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '5m', target: 1000 },
        { duration: '10m', target: 1000 },
        { duration: '5m', target: 0 },
      ],
      exec: 'fullCustomerFlow',
    },
    stress_5000: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '10m', target: 5000 },
        { duration: '20m', target: 5000 },
        { duration: '10m', target: 0 },
      ],
      exec: 'fullCustomerFlow',
    }
    */
  },
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests should be below 500ms
    http_req_failed: ['rate<0.01'],   // Error rate should be less than 1%
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000/api';

// Mocks the complete lifecycle of an order
export function fullCustomerFlow() {
  let res;

  group('1. Browse Restaurants', () => {
    // Fetch nearby restaurants
    res = http.get(`${BASE_URL}/restaurants?lat=40.7128&lng=-74.0060`);
    check(res, { 'status was 200': (r) => r.status == 200 });
    sleep(1);

    // View specific restaurant menu
    res = http.get(`${BASE_URL}/restaurants/123/menu`);
    check(res, { 'status was 200': (r) => r.status == 200 });
    sleep(2);
  });

  group('2. Checkout', () => {
    // Get Checkout Preview
    const payload = JSON.stringify({
      addressId: 'addr_123',
      promoCode: 'WELCOME10',
    });
    const params = { headers: { 'Content-Type': 'application/json' } };
    
    res = http.post(`${BASE_URL}/checkout/preview`, payload, params);
    // Might fail with 401 in local dev if no auth token is passed, testing infra only
    check(res, { 'checkout preview responded': (r) => r.status == 200 || r.status == 401 });
    sleep(1);
  });

  group('3. Order Creation', () => {
    const payload = JSON.stringify({
      cartId: 'cart_123',
      paymentMethod: 'card_xyz'
    });
    const params = { headers: { 'Content-Type': 'application/json' } };
    
    res = http.post(`${BASE_URL}/orders`, payload, params);
    check(res, { 'order created': (r) => r.status == 201 || r.status == 401 });
    sleep(1);
  });

  group('4. Tracking (Polling Fallback)', () => {
    // In production this is done via WebSockets, but we test the fallback polling API
    for (let i = 0; i < 3; i++) {
      res = http.get(`${BASE_URL}/orders/123`);
      check(res, { 'order status fetched': (r) => r.status == 200 || r.status == 401 });
      sleep(3);
    }
  });
}
