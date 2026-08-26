import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { Link, useNavigate } from "react-router-dom";

import { api, type ApiResponse, type User } from "../lib/api";

export function AppHeader() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ["me"],
    queryFn: () => api.get<ApiResponse<User>>("/auth/me"),
    retry: false,
    staleTime: 30_000,
  });

  const logout = useMutation({
    mutationFn: () => api.post<ApiResponse<null>>("/auth/logout"),
    onSuccess: () => {
      queryClient.clear();
      navigate("/login", {
        replace: true,
      });
    },
  });

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <Link to="/todos" className="text-lg font-semibold">
          SHK Todo
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-zinc-500 sm:block">
            {data?.data?.email}
          </span>

          <button
            type="button"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-100 disabled:opacity-50"
          >
            {logout.isPending ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </header>
  );
}
