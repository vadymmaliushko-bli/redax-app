import { configureStore, combineReducers } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import { baseApi } from "@/shared/api" // Імпортуємо наш базовий API

// 1. Збираємо всі редюсери.
// В FSD ми зазвичай використовуємо combineReducers,
// щоб мати чіткий контроль над структурою.
const rootReducer = combineReducers({
  // Додаємо базовий API (shared layer)
  [baseApi.reducerPath]: baseApi.reducer,

  // Тут будуть твої слайси з entities або features
  // наприклад: [userSlice.name]: userSlice.reducer,
})

// 2. Типізація стану
export type RootState = ReturnType<typeof rootReducer>

export const makeStore = (preloadedState?: Partial<RootState>) => {
  const store = configureStore({
    reducer: rootReducer,
    // Додаємо middleware базового API
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware().concat(baseApi.middleware),
    preloadedState,
  })

  setupListeners(store.dispatch)
  return store
}

export const store = makeStore()

// 3. Допоміжні типи
export type AppStore = typeof store
export type AppDispatch = AppStore["dispatch"]
