import { useParams, Link } from "react-router-dom"
import { Header } from "@/widgets/header"
import { useGetPostByIdQuery } from "@/shared/api"

export const PostDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const postId = id ? parseInt(id, 10) : 0
  const { data: post, isLoading, error } = useGetPostByIdQuery(postId)

  return (
    <div className="page">
      <Header />
      <main style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
        <Link
          to="/posts"
          style={{
            display: "inline-block",
            marginBottom: "1rem",
            color: "#007bff",
            textDecoration: "none",
          }}
        >
          ← Назад до списку постів
        </Link>

        {isLoading && <p>Завантаження...</p>}
        {error && <p style={{ color: "red" }}>Помилка завантаження поста</p>}

        {post && (
          <article>
            <h1>{post.title}</h1>
            <p style={{ color: "#666", marginBottom: "1rem" }}>ID: {post.id}</p>
            <p style={{ lineHeight: "1.6", whiteSpace: "pre-wrap" }}>
              {post.body}
            </p>
          </article>
        )}
      </main>
    </div>
  )
}

