import { useEffect, useState } from "react"
import axios from "axios"
import { LoaderCircle, Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { Input } from "@/components/ui/input"
import { formatPostDate } from "@/lib/formatPostDate"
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

function SearchField({
  value,
  suggestions,
  showSuggestions,
  suggestionsReady,
  inputClassName,
  iconClassName,
  onChange,
  onSubmit,
  onFocus,
  onSelectSuggestion,
}) {
  return (
    <form className="relative" onSubmit={onSubmit}>
      <Input
        type="search"
        placeholder="Search"
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        className={inputClassName}
      />
      <Search className={iconClassName} />

      {/* แสดงชื่อบทความที่ใกล้เคียง ตอนกำลังพิมพ์ในช่องค้นหา */}
      {showSuggestions && value.trim() && (
        <ul className="absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-xl border border-[#EFEEEB] bg-white py-2 shadow-lg">
          {!suggestionsReady ? (
            <li className="px-4 py-2 text-sm text-stone">Searching...</li>
          ) : suggestions.length > 0 ? (
            suggestions.map((post) => (
              <li key={post.id}>
                <button
                  type="button"
                  onClick={() => onSelectSuggestion(post.id)}
                  className="w-full px-4 py-2 text-left text-sm text-ink hover:bg-paper"
                >
                  {post.title}
                </button>
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-sm text-stone">No results found</li>
          )}
        </ul>
      )}
    </form>
  )
}

function ArticleSection() {
  const navigate = useNavigate()
  // หมวดที่เลือก ตอนเปิดเว็บเริ่มที่ Highlight ซึ่งหมายถึงทุกหมวด
  const [category, setCategory] = useState("Highlight")
  // คำที่พิมพ์ในช่องค้นหา และคำที่ยืนยันแล้วตอนกด Enter
  const [searchInput, setSearchInput] = useState("")
  const [keyword, setKeyword] = useState("")
  // ใช้ตอนกดค้นหาซ้ำด้วยคำเดิม เพื่อให้โหลดใหม่ได้
  const [searchTick, setSearchTick] = useState(0)
  const [suggestions, setSuggestions] = useState([])
  const [suggestionsReady, setSuggestionsReady] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  // บทความที่ดึงมาจาก Server เก็บไว้เพื่อแสดงและต่อท้ายตอนกด View more
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  // true คือยังมีหน้าถัดไปให้โหลด
  const [hasMore, setHasMore] = useState(true)
  // true ตอนกำลังรอ Server
  const [isLoading, setIsLoading] = useState(true)

  // Highlight ไม่ส่งชื่อหมวด เพื่อให้ Server คืนทุกหมวด
  const categoryParam = category === "Highlight" ? "" : category

  // ดึงบทความจาก API ตามหน้า หมวด และคำค้นหา
  async function fetchPosts() {
    setIsLoading(true)

    try {
      const response = await axios.get(
        "https://blog-post-project-api.vercel.app/posts",
        {
          params: {
            page,
            limit: 6,
            category: categoryParam,
            keyword,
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

  // โหลดใหม่ทุกครั้งที่หน้า หมวด คำค้นหา หรือการกดค้นหาเปลี่ยน
  useEffect(() => {
    fetchPosts()
  }, [page, category, keyword, searchTick])

  // พิมพ์ในช่องค้นหาแล้วดึงชื่อบทความที่ตรงกับคำนั้นมาโชว์ในรายการแนะนำ
  useEffect(() => {
    const query = searchInput.trim()

    if (!query) {
      return
    }

    setSuggestionsReady(false)

    const timer = setTimeout(async () => {
      try {
        const response = await axios.get(
          "https://blog-post-project-api.vercel.app/posts",
          {
            params: {
              page: 1,
              limit: 6,
              category: categoryParam,
              keyword: query,
            },
          }
        )
        setSuggestions(response.data.posts)
      } catch (error) {
        console.error("Error fetching search suggestions:", error)
      } finally {
        setSuggestionsReady(true)
      }
    }, 250)

    return () => clearTimeout(timer)
  }, [searchInput, categoryParam])

  // เปลี่ยนหมวดแล้วเริ่มนับหน้าใหม่ และล้างบทความชุดเก่า
  function handleCategoryChange(value) {
    setCategory(value)
    setPosts([])
    setPage(1)
    setHasMore(true)
    // โชว์ Loading ทันที กันข้อความ No results found โผล่ก่อนข้อมูลมา
    setIsLoading(true)
  }

  function handleSearchChange(event) {
    setSearchInput(event.target.value)
    setShowSuggestions(true)
    // ยังไม่รู้ผลค้นหา ให้ขึ้น Searching... แทน No results found
    setSuggestionsReady(false)
  }

  // กด Enter แล้วค้นหาบทความจาก Title, Description หรือเนื้อหา
  function handleSearchSubmit(event) {
    event.preventDefault()
    // อ่านค่าจากช่องค้นหาโดยตรง กันกรณีกด Enter เร็วกว่ารอบอัปเดต state
    const nextKeyword = event.currentTarget.querySelector("input").value.trim()
    setSearchInput(nextKeyword)
    setKeyword(nextKeyword)
    setPosts([])
    setPage(1)
    setHasMore(true)
    setShowSuggestions(false)
    // โชว์ Loading ทันที กันข้อความ No results found โผล่ก่อนข้อมูลมา
    setIsLoading(true)
    setSearchTick((tick) => tick + 1)
  }

  function handleSelectSuggestion(postId) {
    setShowSuggestions(false)
    navigate(`/post/${postId}`)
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
          <div className="w-72">
            <SearchField
              value={searchInput}
              suggestions={suggestions}
              showSuggestions={showSuggestions}
              suggestionsReady={suggestionsReady}
              inputClassName="h-10 rounded-lg bg-white pr-10"
              iconClassName="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-stone"
              onChange={handleSearchChange}
              onSubmit={handleSearchSubmit}
              onFocus={() => setShowSuggestions(true)}
              onSelectSuggestion={handleSelectSuggestion}
            />
          </div>
        </div>

        <div className="mt-6 space-y-5 lg:hidden">
          <SearchField
            value={searchInput}
            suggestions={suggestions}
            showSuggestions={showSuggestions}
            suggestionsReady={suggestionsReady}
            inputClassName="h-12 rounded-xl bg-white pr-11"
            iconClassName="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink"
            onChange={handleSearchChange}
            onSubmit={handleSearchSubmit}
            onFocus={() => setShowSuggestions(true)}
            onSelectSuggestion={handleSelectSuggestion}
          />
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
                id={post.id}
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

        {/* ค้นหาแล้วไม่พบบทความ ให้แจ้งผู้ใช้ */}
        {!isLoading && posts.length === 0 && (
          <p className="mt-10 text-center text-sm text-stone">No results found</p>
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
