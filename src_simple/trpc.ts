import { initTRPC } from '@trpc/server';
import { z } from 'zod';

const t = initTRPC.create();

// Тип задачи
export type Todo = {
  id: number;
  title: string;
  done: boolean;
};

// Память для хранения задач
const todos: Todo[] = [];

// Создание tRPC роутера
export const appRouter = t.router({
  getTodos: t.procedure.query(() => {
    return todos;
  }),

  addTodo: t.procedure.input(z.object({ title: z.string() })).mutation(({ input }) => {
    const newTodo: Todo = { id: Date.now(), title: input.title, done: false };
    todos.push(newTodo);
    return newTodo;
  }),

  toggleTodo: t.procedure.input(z.object({ id: z.number() })).mutation(({ input }) => {
    const todo = todos.find((t) => t.id === input.id);
    if (!todo) throw new Error('Todo not found');
    todo.done = !todo.done;
    return todo;
  }),
});

// Тип роутера для клиента
export type AppRouter = typeof appRouter;
