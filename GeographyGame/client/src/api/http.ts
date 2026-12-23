export const apiServer: string =import.meta.env.VITE_API_SERVER ?? "";

/** An error from the API, carrying the problem-details `detail` (e.g. "Player limit hit") as its message. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function toApiError(response: Response) {
  let message = response.statusText || `Request failed (${response.status})`;
  try {
    const problem = await response.json();
    message = problem.detail ?? problem.title ?? message;
  } catch {
    // body was not JSON; keep the status text
  }
  return new ApiError(response.status, message);
}

/**
 * A call to the API. The browser signs it in with its session cookie, which is HttpOnly so no script here can read
 * it; the page and the API share an origin (in development through Vite's proxy), so the cookie goes along.
 */
export async function request<T>(
  method: "GET" | "POST" | "DELETE",
  path: string,
  body?: object,
  extraHeaders?: Record<string, string>,
): Promise<T> {
  const headers: Record<string, string> = { ...extraHeaders };
  if (body) headers["Content-Type"] = "application/json";

  const response = await fetch(`${apiServer}/${path}`, {
    method,
    headers,
    credentials: "same-origin",
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) throw await toApiError(response);
  return (await response.json()) as T;
}
