import type { LoginResponse, Todo } from "./types";

const BASE_URL = "http://localhost:3000/api";

export async function login(email: string, password: string): Promise<LoginResponse> {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message ?? "Innlogging feilet");
  }

  localStorage.setItem("LoggedinUser", email)

  return response.json();
}

/* todos */

export async function getTodos(): Promise<Todo[]> {
    const response = await fetch(`${BASE_URL}/todos`)
    if (!response.ok) {
        throw new Error(('Kan ikke hente todos'))
    }

    return response.json()
}