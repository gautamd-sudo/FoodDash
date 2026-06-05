import { test, expect } from '@playwright/test';

test.describe('API Validation', () => {

  const BASE_URL = 'http://localhost:8080';

  test('Auth APIs', async ({ request }) => {
    // const res = await request.post(`${BASE_URL}/auth/login`, {
    //   data: { email: 'test@example.com', password: 'testpassword' }
    // });
    // expect(res.ok()).toBeTruthy();
  });

  test('Checkout APIs', async ({ request }) => {
    // Validate /checkout/preview
  });

});
