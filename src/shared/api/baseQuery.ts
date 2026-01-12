// src/shared/api/baseQuery.ts
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { RootState } from "@/app/store"

/**
 * Базова конфігурація запитів.
 * Ми використовуємо fetchBaseQuery — це обгортка над стандартним fetch,
 * оптимізована для роботи з Redux Toolkit.
 */
export const baseQuery = fetchBaseQuery({
  // JSONPlaceholder - відкритий API для тестування
  // Можна змінити через env змінну VITE_API_URL
  baseUrl:
    (import.meta.env.VITE_API_URL as string | undefined) ?? "https://jsonplaceholder.typicode.com",

  prepareHeaders: (headers, { getState }) => {
    // Дістаємо стан через RootState, який ми експортували в app/store
    const state = getState() as RootState

    // Припустимо, ти зберігаєш токен у слайсі 'auth' (сутність session)
    // Якщо його ще немає, можна тимчасово брати з localStorage
    const authToken = (state as { auth?: { token?: string } }).auth?.token
    const token: string | null = authToken ?? localStorage.getItem("token")

    // JSONPlaceholder не потребує авторизації, але залишаємо для майбутнього використання
    if (token) {
      // Додаємо Bearer токен до кожного запиту автоматично
      headers.set("authorization", `Bearer ${token}`)
    }

    return headers
  },
})
