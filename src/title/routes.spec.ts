import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import Fastify, { FastifyInstance } from 'fastify';
import { titleRoutes } from './routes.js';

describe('Title Routes', () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    app = Fastify();
    await app.register(titleRoutes);
    await app.ready();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('GET /api/title', () => {
    it('should return 200', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/title',
      });

      expect(response.statusCode).toBe(200);
    });

    it('should return content-type text/plain', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/title',
      });

      expect(response.headers['content-type']).toContain('text/plain');
    });

    it('should return PolyShopping as the body', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/title',
      });

      expect(response.body).toBe('PolyShopping');
    });
  });
});
