import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Phase 2 E2E Validation', () => {
  let app: INestApplication;
  let server: any;
  let adminToken: string;
  let customerToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    server = app.getHttpServer();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Authentication & Authorization', () => {
    it('should login as admin', async () => {
      const res = await request(server)
        .post('/auth/login')
        .send({
          email: 'admin@fooddash.com',
          password: 'password123',
        });
      expect(res.status).toBe(200);
      expect(res.body.tokens.accessToken).toBeDefined();
      adminToken = res.body.tokens.accessToken;
    });

    it('should login as customer', async () => {
      const res = await request(server)
        .post('/auth/login')
        .send({
          email: 'customer1@example.com',
          password: 'password123',
        });
      expect(res.status).toBe(200);
      expect(res.body.tokens.accessToken).toBeDefined();
      customerToken = res.body.tokens.accessToken;
    });

    it('customer should not access admin routes', async () => {
      const res = await request(server)
        .patch('/restaurants/123/approve') // Doesn't matter if 123 is valid, should get 403
        .set('Authorization', `Bearer ${customerToken}`)
        .send({ status: 'APPROVED' });
      expect(res.status).toBe(403);
    });
  });

  describe('Restaurant & Menu Management', () => {
    let newRestaurantId: string;
    let newCategoryId: string;

    it('should fetch public restaurants', async () => {
      const res = await request(server).get('/restaurants');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBeGreaterThan(0);
      newRestaurantId = res.body[0]._id;
    });

    it('should fetch menu categories for restaurant', async () => {
      const res = await request(server).get(`/menus/categories/restaurant/${newRestaurantId}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      if (res.body.length > 0) {
        newCategoryId = res.body[0]._id;
      }
    });

    it('should fetch menu items for restaurant', async () => {
      const res = await request(server).get(`/menus/restaurant/${newRestaurantId}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
    });
  });
});
