import { createApi } from "@reduxjs/toolkit/query/react"
import { baseQuery } from "./baseQuery"

export const baseApi = createApi({
  reducerPath: "api", // Назва в Redux Store
  baseQuery: baseQuery,
  tagTypes: ["User", "WorkProcess", "Analytics", "Post"], // Глобальні теги для інвалідації кешу
  endpoints: () => ({}), // Порожньо, бо ендпоїнти будуть ін'єктуватися
})
