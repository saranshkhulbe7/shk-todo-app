import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { AppHeader } from "../../components/AppHeader";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { TodoForm } from "../../components/TodoForm";
import { ApiError, api, type ApiResponse, type Todo } from "../../lib/api";

export default function NewTodoPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const createTodo = useMutation({
    mutationFn: (input: { title: string; description: string | null }) =>
      api.post<ApiResponse<Todo>>("/todo", input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos"] });
      navigate("/todos");
    },
  });

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-stone-50 text-zinc-900">
        <AppHeader />
        <main className="mx-auto max-w-xl px-4 py-8">
          <Link
            to="/todos"
            className="text-sm text-zinc-500 hover:text-zinc-900"
          >
            Back to todos
          </Link>
          <h1 className="mt-4 text-2xl font-semibold">New todo</h1>
          <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <TodoForm
              submitLabel="Create todo"
              isPending={createTodo.isPending}
              error={
                createTodo.error instanceof ApiError
                  ? createTodo.error.message
                  : createTodo.isError
                    ? "Unable to create todo"
                    : undefined
              }
              onSubmit={({ title, description }) =>
                createTodo.mutate({
                  title,
                  description: description.trim() || null,
                })
              }
            />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
