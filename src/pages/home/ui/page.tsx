import { Link } from "react-router-dom"
import { Header } from "@/widgets/header"

export const HomePage = () => {
  return (
    <div className="page">
      <Header />
      <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <h1>Головна сторінка</h1>
        <p>Вітаємо в нашому застосунку!</p>
        <nav style={{ marginTop: "2rem" }}>
          <Link
            to="/posts"
            style={{
              display: "inline-block",
              padding: "0.5rem 1rem",
              background: "#007bff",
              color: "white",
              textDecoration: "none",
              borderRadius: "4px",
            }}
          >
            Переглянути пости
          </Link>
        </nav>
      </main>
    </div>
  )
}
