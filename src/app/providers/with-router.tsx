import type { PropsWithChildren } from "react"
import { BrowserRouter } from "react-router-dom"

export const WithRouter = ({ children }: PropsWithChildren) => {
  return <BrowserRouter>{children}</BrowserRouter>
}

