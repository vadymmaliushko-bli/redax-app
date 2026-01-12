import { Link } from "react-router-dom"
import { Header } from "@/widgets/header"
import { useGetPostsQuery } from "@/shared/api"

export const PostsPage = () => {
  const { data: posts, isLoading, error } = useGetPostsQuery(undefined)

  return (
    <div className="page">
      <Header />
      <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <h1>Список постів</h1>
        <Link
          to="/"
          style={{
            display: "inline-block",
            marginBottom: "1rem",
            color: "#007bff",
            textDecoration: "none",
          }}
        >
          ← На головну
        </Link>

        {isLoading && <p>Завантаження...</p>}
        {error && <p style={{ color: "red" }}>Помилка завантаження постів</p>}

        {posts && (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {posts.map(post => (
              <li
                key={post.id}
                style={{
                  marginBottom: "1rem",
                  padding: "1rem",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                }}
              >
                <Link
                  to={`/posts/${String(post.id)}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <h2 style={{ margin: "0 0 0.5rem 0", color: "#007bff" }}>
                    {post.title}
                  </h2>
                  <p style={{ margin: 0, color: "#666" }}>
                    {post.body.substring(0, 100)}...
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}

