import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ApiError, api, type ApiResponse, type User } from "../lib/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("saranshkhulbe7@gmail.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const from = (location.state as { from?: string } | null)?.from || "/todos";

  const login = useMutation({
    mutationFn: (credentials: { email: string; password: string }) =>
      api.post<ApiResponse<User>>("/auth/login", credentials),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["me"] });
      navigate(from, { replace: true });
    },
    onError: (requestError) => {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Unable to log in",
      );
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-4 text-zinc-900">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setError("");
          login.mutate({ email, password });
        }}
        className="w-full max-w-sm space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        <div>
          <h1 className="text-2xl font-semibold">Login</h1>
        </div>

        <label className="block space-y-1">
          <span className="text-sm text-zinc-700">Email</span>
          <input
            type="email"
            value={email}
            required
            autoComplete="email"
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-zinc-500"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-sm text-zinc-700">Password</span>
          <input
            type="password"
            value={password}
            minLength={8}
            required
            autoComplete="current-password"
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-zinc-500"
          />
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={login.isPending}
          className="w-full rounded-lg bg-zinc-900 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          {login.isPending ? "Logging in..." : "Log in"}
        </button>

        <p className="text-center text-sm text-zinc-500">
          New here?{" "}
          <Link to="/signup" className="text-zinc-900 underline">
            Sign up here
          </Link>
        </p>
      </form>
    </main>
  );
}
