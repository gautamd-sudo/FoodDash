import { test as base } from '@playwright/test';

// Declare the types of your fixtures.
type MyFixtures = {
  customerAppUrl: string;
  adminAppUrl: string;
  restaurantAppUrl: string;
  loginCustomer: () => Promise<void>;
};

export const test = base.extend<MyFixtures>({
  customerAppUrl: ['http://localhost:8081', { option: true }],
  adminAppUrl: ['http://localhost:5173', { option: true }],
  restaurantAppUrl: ['http://localhost:5174', { option: true }],
  
  loginCustomer: async ({ page, customerAppUrl }, use) => {
    await use(async () => {
      await page.goto(customerAppUrl);
      // Simulate authentication state injection or UI interaction
      await page.evaluate(() => {
        localStorage.setItem('auth_token', 'mock_e2e_token');
      });
      await page.reload();
    });
  },
});

export { expect } from '@playwright/test';
