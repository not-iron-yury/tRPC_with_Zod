import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { appRouter } from './trpc';

const server = createHTTPServer({
  router: appRouter,
  // createContext: () => null, // здесь можно передавать auth/context
});

const port = 4000;
server.listen(port);
console.log(`tRPC server running: http://localhost:${port}`);
