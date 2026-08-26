import { prisma } from "../db/prisma";

type TodoStatus = "all" | "active" | "completed";

type CreateTodoInput = {
  title: string;
  description?: string | null;
};

type UpdateTodoInput = {
  title?: string;
  description?: string | null;
};

export class TodoService {
  async create(userId: number, input: CreateTodoInput) {
    return prisma.todo.create({
      data: {
        userId,
        title: input.title,
        description: input.description ?? null,
      },
    });
  }

  async getAll(userId: number, status: TodoStatus) {
    return prisma.todo.findMany({
      where: {
        userId,
        deletedAt: null,
        ...(status === "active" ? { completed: false } : {}),
        ...(status === "completed" ? { completed: true } : {}),
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async getById(userId: number, id: number) {
    return prisma.todo.findFirst({
      where: {
        id,
        userId,
        deletedAt: null,
      },
    });
  }

  async update(userId: number, id: number, input: UpdateTodoInput) {
    const result = await prisma.todo.updateMany({
      where: {
        id,
        userId,
        deletedAt: null,
      },
      data: input,
    });
    if (result.count === 0) {
      return null;
    }
    return prisma.todo.findFirst({
      where: {
        id,
        userId,
        deletedAt: null,
      },
    });
  }

  async toggleComplete(userId: number, id: number) {
    const todo = await this.getById(userId, id);
    if (!todo) {
      return null;
    }
    const completed = !todo.completed;
    const result = await prisma.todo.updateMany({
      where: {
        id,
        userId,
        deletedAt: null,
      },
      data: {
        completed,
        completedAt: completed ? new Date() : null,
      },
    });

    if (result.count === 0) {
      return null;
    }

    return this.getById(userId, id);
  }

  async softDelete(userId: number, id: number) {
    const result = await prisma.todo.updateMany({
      where: {
        id,
        userId,
        deletedAt: null,
      },
      data: {
        deletedAt: new Date(),
      },
    });
    return result.count > 0;
  }
}
