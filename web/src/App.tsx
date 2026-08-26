import { useQuery } from "@tanstack/react-query";
import { api } from "./lib/api";

function App() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["health"],
    queryFn: () => api.get("/health"),
  });
  console.log("data", data);

  return (
    <>
      {isLoading && <p className="mt-4">Checking backend...</p>}
      {isError && <p className="mt-4 text-red-400">{error.message}</p>}
      {data?.ok && <p className="mt-4 text-green-400">Backend connected</p>}
      <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center">
        <h1 className="text-4xl font-bold">Initial setup</h1>
      </main>
    </>
  );
}

export default App;
