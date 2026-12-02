// The ONE place in the frontend that calls fetch.
// Every feature file (auth.api.ts, blog.api.ts, ...) goes through this function.

export async function apiClient<T>(
  url: string,
  options: { method?: string; body?: object } = {}
): Promise<T> {
  // 1. Send the request
  const response = await fetch(url, {
    method: options.method || "GET",
    headers: { "Content-Type": "application/json" },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  // 2. Read the JSON reply (use an empty object if the reply isn't JSON)
  const data = await response.json().catch(() => ({}));

  // 3. If the server answered with an error (400, 401, 500...), throw it
    // 3. If the server answered with an error (400, 401, 500...), throw it
  if (!response.ok) {
    const error = new Error(data.message || "Something went wrong") as Error & {
      status: number;
    };
    error.status = response.status; // keep the number so the caller can react
    throw error;
  }

  // 4. Otherwise give the data back
  return data;
}