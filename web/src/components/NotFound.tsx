import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-4 text-zinc-900">
      <div className="text-center">
        <p className="text-5xl font-bold">404</p>
        <p className="mt-2 text-zinc-500">This page does not exist.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
