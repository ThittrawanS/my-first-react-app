import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { BlogCard } from "./BlogCard"
import { blogPosts } from "../data/blogPosts"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// สถานการณ์ที่ 2: รายการ Category ที่เอาไปเรนเดอร์ทั้งปุ่ม Desktop และ Select ของ Mobile
const categories = ["Highlight", "Cat", "Inspiration", "General"]

function ArticleSection() {
  return (
    <section className="px-4 pt-0 pb-0 sm:px-6 lg:px-8 lg:pb-4">
      <div className="mx-auto max-w-7xl rounded-t-none rounded-b-none bg-paper px-5 pt-2 pb-6 sm:px-8 lg:rounded-2xl lg:py-8">
        <h2 className="text-xl font-semibold text-ink">Latest articles</h2>

        <div className="mt-6 hidden items-center justify-between gap-4 rounded-xl bg-[#EFEEEB] px-4 py-3 lg:flex">
          {/* Todo 1: ปุ่ม Category บน Desktop เรนเดอร์จาก categories ด้วย Array.map() */}
          {/* ยังไม่ใช้ state ปุ่ม Highlight ถูกเน้นไว้ตายตัวตามหน้าตา UI */}
          <div className="flex items-center gap-1">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  category === "Highlight"
                    ? "rounded-lg bg-[#E4E2DE] px-4 py-2 text-sm font-medium text-ink"
                    : "rounded-lg px-4 py-2 text-sm text-ink"
                }
              >
                {category}
              </button>
            ))}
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
            <Select defaultValue="Highlight">
              <SelectTrigger className="h-12 w-full rounded-xl bg-white px-4">
                <SelectValue placeholder="Highlight" />
              </SelectTrigger>
              <SelectContent>
                {/* Todo 2: SelectItem บน Mobile เรนเดอร์จาก categories ด้วย Array.map() */}
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* สถานการณ์ที่ 1: การ์ดบทความเรนเดอร์จาก blogPosts ด้วย Array.map() */}
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-8">
          {blogPosts.map((post) => (
            <BlogCard
              key={post.id}
              image={post.image}
              imagePosition={post.imagePosition}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={post.date}
            />
          ))}
        </div>

        <a href="#articles" className="mt-8 block text-center text-sm font-medium text-ink underline lg:hidden">
          View more
        </a>
      </div>
    </section>
  )
}

export default ArticleSection
