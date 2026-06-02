import type { FastifyInstance } from 'fastify';

const APP_TITLE = 'PolyShopping';

export async function titleRoutes(fastify: FastifyInstance) {
  fastify.get('/api/title', async (_request, reply) => {
    reply.type('text/plain');
    return APP_TITLE;
  });
}
