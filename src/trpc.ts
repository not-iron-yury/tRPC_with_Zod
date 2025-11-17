import { initTRPC } from '@trpc/server';
import { z } from 'zod';

const t = initTRPC.create();

// ----- Тип и хранилище -----
export type User = {
  id: number;
  name: string;
  age: number;
  email: string;
};

const users: User[] = [];
let nextId = 1;

// ----- Zod схемы -----
export const createUserSchema = z.object({
  name: z.string().min(1, 'name required'),
  age: z.number().int().nonnegative('age must be >= 0'),
  email: z.string().email('invalid email'),
});

export const deleteUserSchema = z.object({
  id: z.number().int().positive('id must be positive'),
});

// ----- tRPC router -----
export const appRouter = t.router({
  // получить всех пользователей
  getUsers: t.procedure.query(() => {
    return users;
  }),

  // создать пользователя (валидируется Zod'ом)
  createUser: t.procedure.input(createUserSchema).mutation(({ input }) => {
    const user: User = { id: nextId++, name: input.name, age: input.age, email: input.email };
    users.push(user);
    return user;
  }),

  // удалить пользователя по id
  deleteUser: t.procedure.input(deleteUserSchema).mutation(({ input }) => {
    const idx = users.findIndex((u) => u.id === input.id);
    if (idx === -1) {
      // tRPC поддерживает бросание ошибок — клиент получит ошибку
      throw new Error(`User with id=${input.id} not found`);
    }
    const [removed] = users.splice(idx, 1);
    return removed;
  }),
});

// Тип роутера для клиента
export type AppRouter = typeof appRouter;
