import { screen } from "@testing-library/react"
import { BrowserRouter } from "react-router-dom"
import { HomePage } from "./page"
import { renderWithProviders } from "@/shared/lib/testing"

test("HomePage should render correctly", () => {
  renderWithProviders(
    <BrowserRouter>
      <HomePage />
    </BrowserRouter>,
  )

  // Check if Header with logo is rendered
  expect(screen.getByText("WORK_FLOW")).toBeInTheDocument()
  expect(screen.getByText("Головна сторінка")).toBeInTheDocument()
})
