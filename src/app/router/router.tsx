import { Routes, Route } from "react-router-dom"
import { HomePage } from "@/pages/home"
import { PostsPage } from "@/pages/posts"
import { PostDetailPage } from "@/pages/post-detail"

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/posts" element={<PostsPage />} />
      <Route path="/posts/:id" element={<PostDetailPage />} />
    </Routes>
  )
}

