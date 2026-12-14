import type { Book, CreateBookData, UpdateBookData } from "../../../shared/types";

const API_URL = import.meta.env.VITE_API_URL || "/api/books";


async function handleApiError(response: Response, defaultMessage: string): Promise<never> {
  const data = await response.json().catch(() => null);

  throw new Error(typeof data?.message === "string" ? data.message : defaultMessage);
}

export async function getBooks(query: string = "", signal?: AbortSignal): Promise<Book[]> {
  const response = await fetch(`${API_URL}?${query}`, {signal});
  if (!response.ok) {
    await handleApiError(response, "Не удалось загрузить книги");
  }

  return await response.json();
}

export async function getBook(id: string, signal?: AbortSignal): Promise<Book> {
  const response = await fetch(`${API_URL}/${id}`, {signal});
  if (!response.ok) {
    await handleApiError(response, "Не удалось загрузить книгу");
  }

  return await response.json();
}

export async function createBook(data: CreateBookData): Promise<Book> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    await handleApiError(response, "Не удалось создать книгу");
  }

  return await response.json();
}

export async function updateBook(id: string, data: UpdateBookData): Promise<Book> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    await handleApiError(response, "Не удалось обновить книгу");
  }

  return await response.json();
}

export async function deleteBook(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    await handleApiError(response, "Не удалось удалить книгу");
  }
}