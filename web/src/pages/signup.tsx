import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError, api, type ApiResponse, type User } from "../lib/api";

export default function SignupPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const signup = useMutation({
    mutationFn: (credentials: { email: string; password: string }) =>
      api.post<ApiResponse<User>>("/auth/signup", credentials),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["me"] });
      navigate("/todos", { replace: true });
    },
    onError: (requestError) => {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Unable to create your account",
      );
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-4 text-zinc-900">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setError("");
          signup.mutate({ email, password });
        }}
        className="w-full max-w-sm space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        <div>
          <h1 className="text-2xl font-semibold">Sign up</h1>
          <p className="mt-1 text-sm text-zinc-500"></p>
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
            autoComplete="new-password"
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-zinc-500"
          />
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={signup.isPending}
          className="w-full rounded-lg bg-zinc-900 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          {signup.isPending ? "Creating account..." : "Create account"}
        </button>

        <p className="text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link to="/login" className="text-zinc-900 underline">
            Log in
          </Link>
        </p>
      </form>
    </main>
  );
}
