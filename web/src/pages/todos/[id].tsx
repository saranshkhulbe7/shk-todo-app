import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AppHeader } from "../../components/AppHeader";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { TodoForm } from "../../components/TodoForm";
import { ApiError, api, type ApiResponse, type Todo } from "../../lib/api";

export default function EditTodoPage() {
  const { id } = useParams();
  const todoId = Number(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const todo = useQuery({
    queryKey: ["todo", todoId],
    queryFn: () => api.get<ApiResponse<Todo>>(`/todo/${todoId}`),
    enabled: Number.isSafeInteger(todoId) && todoId > 0,
  });
  const updateTodo = useMutation({
    mutationFn: (input: { title: string; description: string | null }) =>
      api.patch<ApiResponse<Todo>>(`/todo/${todoId}`, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos"] });
      await queryClient.invalidateQueries({ queryKey: ["todo", todoId] });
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
          <h1 className="mt-4 text-2xl font-semibold">Edit todo</h1>

          {todo.isLoading ? (
            <p className="mt-6 text-zinc-500">Loading todo...</p>
          ) : todo.isError || !todo.data?.data ? (
            <p className="mt-6 text-red-600">Todo not found.</p>
          ) : (
            <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
              <TodoForm
                key={todo.data.data.id}
                initialValues={{
                  title: todo.data.data.title,
                  description: todo.data.data.description || "",
                }}
                submitLabel="Save changes"
                isPending={updateTodo.isPending}
                error={
                  updateTodo.error instanceof ApiError
                    ? updateTodo.error.message
                    : updateTodo.isError
                      ? "Unable to update todo"
                      : undefined
                }
                onSubmit={({ title, description }) =>
                  updateTodo.mutate({
                    title,
                    description: description.trim() || null,
                  })
                }
              />
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
