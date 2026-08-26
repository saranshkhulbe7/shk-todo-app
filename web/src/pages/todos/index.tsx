import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
import { AppHeader } from "../../components/AppHeader";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { TodoItem } from "../../components/TodoItem";
import {
  api,
  type ApiResponse,
  type Todo,
  type TodoStatus,
} from "../../lib/api";

const filters: TodoStatus[] = ["all", "active", "completed"];

export default function TodosPage() {
  const [status, setStatus] = useState<TodoStatus>("all");
  const queryClient = useQueryClient();
  const todos = useQuery({
    queryKey: ["todos", status],
    queryFn: () => api.get<ApiResponse<Todo[]>>(`/todo?status=${status}`),
  });

  const refreshTodos = () =>
    queryClient.invalidateQueries({ queryKey: ["todos"] });

  const toggleTodo = useMutation({
    mutationFn: (id: number) =>
      api.patch<ApiResponse<Todo>>(`/todo/${id}/complete`),
    onSuccess: refreshTodos,
  });

  const deleteTodo = useMutation({
    mutationFn: (id: number) => api.delete<ApiResponse<null>>(`/todo/${id}`),
    onSuccess: refreshTodos,
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-stone-50 text-zinc-900">
        <AppHeader />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold">My todos</h1>
            </div>
            <Link
              to="/todos/new"
              className="shrink-0 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
            >
              Add todo
            </Link>
          </div>

          {/* filters */}
          <div className="mt-6 flex gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatus(filter)}
                className={`rounded-lg px-3 py-1.5 text-sm capitalize ${
                  status === filter
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* listing */}
          {todos.isLoading ? (
            <p className="mt-8 text-zinc-500">Loading todos...</p>
          ) : todos.isError ? (
            <p className="mt-8 text-red-600">Unable to load todos.</p>
          ) : todos.data?.data.length ? (
            <ul className="mt-6 space-y-3">
              {todos.data.data.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  isPending={toggleTodo.isPending || deleteTodo.isPending}
                  onToggle={() => toggleTodo.mutate(todo.id)}
                  onDelete={() => deleteTodo.mutate(todo.id)}
                />
              ))}
            </ul>
          ) : (
            <p className="mt-8 rounded-xl border border-zinc-300 bg-white p-6 text-zinc-500">
              No todos here yet.
            </p>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
