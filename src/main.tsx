import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { WithStore } from "./app/providers"
import { WithRouter } from "./app/providers"
import { AppRouter } from "./app/router"
import "@/shared/styles/index.css"

const container = document.getElementById("root")

if (container) {
  const root = createRoot(container)

  root.render(
    <StrictMode>
      <WithStore>
        <WithRouter>
          <AppRouter />
        </WithRouter>
      </WithStore>
    </StrictMode>,
  )
} else {
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file.",
  )
}
