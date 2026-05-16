const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api/v1";

let demoTokenPromise: Promise<string> | null = null;

async function getDemoToken() {
  if (!demoTokenPromise) {
    demoTokenPromise = fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: "demo.operator",
        password: "demo-password"
      })
    })
      .then((response) => response.json())
      .then((payload) => payload.token as string);
  }

  return demoTokenPromise;
}

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed for ${path}`);
  }
  return response.json() as Promise<T>;
}

export async function apiPost<T>(path: string, body: unknown, auth = false): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json"
  };

  if (auth) {
    headers.Authorization = `Bearer ${await getDemoToken()}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(`Request failed for ${path}`);
  }
  return response.json() as Promise<T>;
}

