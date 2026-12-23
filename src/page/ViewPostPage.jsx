import { useEffect, useState } from "react"
import axios from "axios"
import { LoaderCircle } from "lucide-react"
import { useParams } from "react-router-dom"
import { Footer } from "@/components/Footer"
import { NavBar } from "@/components/NavBar"
import { ViewPost } from "@/components/ViewPost"
import NotFoundPage from "./NotFoundPage"

function ViewPostPage() {
  // อ่าน postId จาก URL เช่น /post/1 จะได้ค่า 1
  const { postId } = useParams()
  const [post, setPost] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isNotFound, setIsNotFound] = useState(false)

  // ดึงบทความ 1 เรื่องจาก Server ด้วย Id
  useEffect(() => {
    async function fetchPost() {
      setIsLoading(true)
      setIsNotFound(false)

      try {
        const response = await axios.get(
          `https://blog-post-project-api.vercel.app/posts/${postId}`
        )
        setPost(response.data)
      } catch (error) {
        console.error("Error fetching post:", error)
        setPost(null)
        setIsNotFound(true)
      } finally {
        setIsLoading(false)
      }
    }

    fetchPost()
  }, [postId])

  if (isNotFound) {
    return <NotFoundPage />
  }

  return (
    <div className="min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <NavBar />
      {isLoading ? (
        <div className="flex flex-col items-center gap-2 py-24 text-stone">
          <LoaderCircle className="size-8 animate-spin" />
          <p className="text-sm">Loading...</p>
        </div>
      ) : (
        <ViewPost post={post} />
      )}
      <Footer />
    </div>
  )
}

export default ViewPostPage
