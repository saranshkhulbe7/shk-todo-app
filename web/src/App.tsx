import { Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoutes } from "react-router";
import routes from "~react-pages";
import { NotFound } from "./components/NotFound";
import { api } from "./lib/api";

export default function App() {
  const health = useQuery({
    queryKey: ["health"],
    queryFn: () => api.get<{ ok: boolean }>("/health"),
    retry: false,
    staleTime: Infinity,
  });

  return (
    <>
      <Suspense
        fallback={
          <main className="flex min-h-screen items-center justify-center bg-stone-50 text-zinc-900">
            <p className="text-zinc-500">Loading...</p>
          </main>
        }
      >
        {useRoutes([
          ...routes,
          {
            path: "*",
            element: <NotFound />,
          },
        ])}
      </Suspense>
      <p className="fixed bottom-3 right-4 text-xs text-zinc-500">
        {health.isSuccess ? "API connected" : "API unavailable"}
      </p>
    </>
  );
}
