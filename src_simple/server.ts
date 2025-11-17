import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { appRouter } from './trpc';

const server = createHTTPServer({
  router: appRouter,
});

server.listen(4000);
console.log('tRPC сервер запущен на http://localhost:4000');
