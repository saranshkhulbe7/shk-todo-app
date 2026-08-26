import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { api, type ApiResponse, type User } from "../lib/api";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["me"],
    queryFn: () => api.get<ApiResponse<User>>("/auth/me"),
    retry: false,
    staleTime: 30_000,
  });

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-stone-50 text-zinc-900">
        <p className="text-zinc-500">Checking session...</p>
      </main>
    );
  }

  if (isError || !data?.data) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname + location.search,
        }}
      />
    );
  }

  return children;
}
