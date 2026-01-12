import { Link, useLocation } from "react-router-dom"
import s from "./Header.module.css"

export const Header = () => {
  const location = useLocation()

  return (
    <header className={s.header}>
      <div className={s.leftSection}>
        <Link to="/" className={s.title} style={{ textDecoration: "none" }}>
          Home
        </Link>
        
      </div>
      <div className={s.rightSection}>
        <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link
            to="/"
            style={{
              textDecoration: "none",
              color: location.pathname === "/" ? "#007bff" : "#666",
              fontWeight: location.pathname === "/" ? "bold" : "normal",
            }}
          >
            Головна
          </Link>
          <Link
            to="/posts"
            style={{
              textDecoration: "none",
              color: location.pathname.startsWith("/posts")
                ? "#007bff"
                : "#666",
              fontWeight: location.pathname.startsWith("/posts")
                ? "bold"
                : "normal",
            }}
          >
            Пости
          </Link>
        </nav>
        <div className={s.divider} />
      </div>
    </header>
  )
}
