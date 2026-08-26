import { Link } from "react-router-dom";
import type { Todo } from "../lib/api";

type TodoItemProps = {
  todo: Todo;
  isPending: boolean;
  onToggle: () => void;
  onDelete: () => void;
};

export function TodoItem({
  todo,
  isPending,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <li className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4">
      <input
        type="checkbox"
        checked={todo.completed}
        disabled={isPending}
        onChange={onToggle}
        className="mt-1 size-4 accent-zinc-900"
      />

      <div className="min-w-0 flex-1">
        <Link
          to={`/todos/${todo.id}`}
          className={`font-medium hover:underline ${
            todo.completed ? "text-zinc-400 line-through" : "text-zinc-900"
          }`}
        >
          {todo.title}
        </Link>
        {todo.description ? (
          <p className="mt-1 whitespace-pre-wrap text-sm text-zinc-500">
            {todo.description}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        disabled={isPending}
        onClick={onDelete}
        className="text-sm text-zinc-500 hover:text-red-600 disabled:opacity-50"
      >
        Delete
      </button>
    </li>
  );
}
