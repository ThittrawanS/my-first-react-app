import { useEffect, useState } from "react"
import axios from "axios"
import { LoaderCircle, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { BlogCard } from "./BlogCard"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// รายการหมวดที่ใช้ทั้งปุ่ม Desktop และ Select ของ Mobile
const categories = ["Highlight", "Cat", "Inspiration", "General"]

// แปลงวันที่จาก API เช่น 2024-08-21T00:00:00.000Z เป็น 21 August 2024
function formatPostDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

function ArticleSection() {
  // หมวดที่เลือก ตอนเปิดเว็บเริ่มที่ Highlight ซึ่งหมายถึงทุกหมวด
  const [category, setCategory] = useState("Highlight")
  // บทความที่ดึงมาจาก Server เก็บไว้เพื่อแสดงและต่อท้ายตอนกด View more
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  // true คือยังมีหน้าถัดไปให้โหลด
  const [hasMore, setHasMore] = useState(true)
  // true ตอนกำลังรอ Server
  const [isLoading, setIsLoading] = useState(false)

  // ดึงบทความจาก API ตามหน้าและหมวดที่เลือก
  async function fetchPosts() {
    setIsLoading(true)

    try {
      // Highlight ไม่ส่งชื่อหมวด เพื่อให้ Server คืนทุกหมวด
      const categoryParam = category === "Highlight" ? "" : category

      const response = await axios.get(
        "https://blog-post-project-api.vercel.app/posts",
        {
          params: {
            page,
            limit: 6,
            category: categoryParam,
          },
        }
      )

      // หน้า 1 แทนที่รายการเดิม หน้าถัดไปต่อท้ายของเดิม
      setPosts((prevPosts) =>
        page === 1
          ? response.data.posts
          : [...prevPosts, ...response.data.posts]
      )

      // ถึงหน้าสุดท้ายแล้วให้ซ่อนปุ่ม View more
      setHasMore(response.data.currentPage < response.data.totalPages)
    } catch (error) {
      console.error("Error fetching posts:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // โหลดใหม่ทุกครั้งที่หน้าหรือหมวดเปลี่ยน
  useEffect(() => {
    fetchPosts()
  }, [page, category])

  // เปลี่ยนหมวดแล้วเริ่มนับหน้าใหม่ และล้างบทความชุดเก่า
  function handleCategoryChange(value) {
    setCategory(value)
    setPosts([])
    setPage(1)
    setHasMore(true)
  }

  // กด View more แล้วขอหน้าถัดไป บทความใหม่จะถูกต่อท้าย
  function handleLoadMore() {
    setPage((prevPage) => prevPage + 1)
  }

  return (
    <section className="px-4 pt-0 pb-0 sm:px-6 lg:px-8 lg:pb-4">
      <div className="mx-auto max-w-7xl rounded-t-none rounded-b-none bg-paper px-5 pt-2 pb-6 sm:px-8 lg:rounded-2xl lg:py-8">
        <h2 className="text-xl font-semibold text-ink">Latest articles</h2>

        <div className="mt-6 hidden items-center justify-between gap-4 rounded-xl bg-[#EFEEEB] px-4 py-3 lg:flex">
          <div className="flex items-center gap-1">
            {categories.map((item) => {
              const isSelected = item === category

              return (
                <button
                  key={item}
                  type="button"
                  disabled={isSelected}
                  onClick={() => handleCategoryChange(item)}
                  className={
                    isSelected
                      ? "rounded-lg bg-[#D6D3CE] px-4 py-2 text-sm font-medium text-ink disabled:cursor-not-allowed disabled:opacity-100"
                      : "rounded-lg px-4 py-2 text-sm text-ink hover:bg-[#E4E2DE]"
                  }
                >
                  {item}
                </button>
              )
            })}
          </div>
          <div className="relative w-72">
            <Input
              type="search"
              placeholder="Search"
              className="h-10 rounded-lg bg-white pr-10"
            />
            <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-stone" />
          </div>
        </div>

        <div className="mt-6 space-y-5 lg:hidden">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search"
              className="h-12 rounded-xl bg-white pr-11"
            />
            <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink" />
          </div>
          <div className="space-y-2">
            <p className="text-lg text-stone">Category</p>
            <Select value={category} onValueChange={handleCategoryChange}>
              <SelectTrigger className="h-12 w-full rounded-xl bg-white px-4">
                <SelectValue placeholder="Highlight" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* มีบทความแล้วให้แสดงการ์ดต่อ แม้กำลังโหลดหน้าถัดไป */}
        {posts.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-8">
            {posts.map((post) => (
              <BlogCard
                key={post.id}
                image={post.image}
                category={post.category}
                title={post.title}
                description={post.description}
                author={post.author}
                date={formatPostDate(post.date)}
              />
            ))}
          </div>
        )}

        {/* กำลังรอ Server ให้โชว์ spinner ทั้งตอนเปิดเว็บและตอนกด View more */}
        {isLoading && (
          <div className="mt-10 flex flex-col items-center gap-2 text-stone">
            <LoaderCircle className="size-8 animate-spin" />
            <p className="text-sm">Loading...</p>
          </div>
        )}

        {/* ยังมีหน้าถัดไป และไม่ได้กำลังโหลด ถึงจะโชว์ปุ่ม View more */}
        {hasMore && posts.length > 0 && !isLoading && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={handleLoadMore}
              className="text-sm font-medium text-ink underline"
            >
              View more
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default ArticleSection
