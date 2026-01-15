import { cookies } from "next/headers";

export async function bffFetch(url: string, options: RequestInit = {}) {
  const session = (await cookies()).get("session")?.value;

  const headers = {
    ...(options.headers || {}),
    cookie: `session=${session}`,
  };

  return fetch(url, {
    ...options,
    headers,
  });
}
