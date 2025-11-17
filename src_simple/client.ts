import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
import { AppRouter } from './trpc';

const client = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:4000',
    }),
  ],
});

async function main() {
  // Добавляем задачи
  const todo1 = await client.addTodo.mutate({ title: 'Learn tRPC' });
  const todo2 = await client.addTodo.mutate({ title: 'Write Node.js client' });
  console.log('Added todos:', todo1, todo2);

  // Получаем все задачи
  const todos = await client.getTodos.query();
  console.log('All todos:', todos);

  // Переключаем статус
  const updated = await client.toggleTodo.mutate({ id: todo1.id });
  console.log('Toggled todo:', updated);

  // Получаем обновлённые задачи
  console.log('Todos now:', await client.getTodos.query());
}

main();
