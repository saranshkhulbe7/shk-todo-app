import { useState } from "react";

type TodoFormValues = {
  title: string;
  description: string;
};

type TodoFormProps = {
  initialValues?: TodoFormValues;
  submitLabel: string;
  isPending: boolean;
  error?: string;
  onSubmit: (values: TodoFormValues) => void;
};

export function TodoForm({
  initialValues = { title: "", description: "" },
  submitLabel,
  isPending,
  error,
  onSubmit,
}: TodoFormProps) {
  const [title, setTitle] = useState(initialValues.title);
  const [description, setDescription] = useState(initialValues.description);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ title, description });
      }}
      className="space-y-4"
    >
      <label className="block space-y-1">
        <span className="text-sm text-zinc-700">Title</span>
        <input
          required
          maxLength={200}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-zinc-500"
          placeholder="Your todo"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm text-zinc-700">Description</span>
        <textarea
          maxLength={2000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="min-h-28 w-full resize-y rounded-lg border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-zinc-500"
          placeholder="Optional Description"
        />
      </label>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
