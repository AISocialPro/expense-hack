// lightweight fetch wrapper for /api
export const api = {
  async get<T = any>(path: string): Promise<{ data: T }> {
    const r = await fetch(`/api${path.startsWith("/") ? path : `/${path}`}`, { cache: "no-store" });
    if (!r.ok) throw new Error(await r.text());
    return { data: (await r.json()) as T };
  },
  async post<T = any>(path: string, body: any): Promise<{ data: T }> {
    const r = await fetch(`/api${path.startsWith("/") ? path : `/${path}`}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!r.ok) throw new Error(await r.text());
    return { data: (await r.json()) as T };
  },
};
