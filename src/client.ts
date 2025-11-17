import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
import fetch from 'node-fetch';
import { AppRouter } from './trpc';

const client = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:4000',
      // @ts-ignore node-fetch v2
      fetch,
    }),
  ],
});

async function run() {
  try {
    console.log('--- initial users ---');
    console.log(await client.getUsers.query());

    console.log('\n--- create alice ---');
    const alice = await client.createUser.mutate({
      name: 'Alice',
      age: 28,
      email: 'alice@example.com',
    });
    console.log('created:', alice);

    console.log('\n--- create bob (invalid email) -> expect error ---');
    try {
      // здесь Zod валидация сработает на сервере и вернёт ошибку
      await client.createUser.mutate({ name: 'Bob', age: 30, email: 'not-an-email' } as any);
    } catch (err: any) {
      // tRPC оборачивает ошибки — в простом примере покажем сообщение
      console.error('expected validation error:', err?.message ?? err);
    }

    console.log('\n--- all users after attempts ---');
    console.log(await client.getUsers.query());

    console.log('\n--- delete alice ---');
    const removed = await client.deleteUser.mutate({ id: alice.id });
    console.log('removed:', removed);

    console.log('\n--- delete non-existent id -> expect error ---');
    try {
      await client.deleteUser.mutate({ id: 999 });
    } catch (err: any) {
      console.error('expected delete error:', err?.message ?? err);
    }

    console.log('\n--- final users ---');
    console.log(await client.getUsers.query());
  } catch (e) {
    console.error('unexpected error', e);
  }
}

run();
