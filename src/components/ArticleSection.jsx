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

const categories = ["Highlight", "Cat", "Inspiration", "General"]

function ArticleSection() {
  return (
    <section className="px-4 pb-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-2xl bg-paper px-5 py-8 sm:px-8">
        <h2 className="text-xl font-semibold text-ink">Latest articles</h2>

        <div className="mt-6 hidden items-center justify-between gap-4 rounded-xl bg-[#EFEEEB] px-4 py-3 lg:flex">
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
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <BlogCard
            image={blogPosts[0].image}
            category={blogPosts[0].category}
            title={blogPosts[0].title}
            description={blogPosts[0].description}
            author={blogPosts[0].author}
            date={blogPosts[0].date}
          />
          <BlogCard
            image={blogPosts[1].image}
            category={blogPosts[1].category}
            title={blogPosts[1].title}
            description={blogPosts[1].description}
            author={blogPosts[1].author}
            date={blogPosts[1].date}
          />
          <BlogCard
            image={blogPosts[2].image}
            category={blogPosts[2].category}
            title={blogPosts[2].title}
            description={blogPosts[2].description}
            author={blogPosts[2].author}
            date={blogPosts[2].date}
          />
          <BlogCard
            image={blogPosts[3].image}
            imagePosition="center bottom"
            category={blogPosts[3].category}
            title={blogPosts[3].title}
            description={blogPosts[3].description}
            author={blogPosts[3].author}
            date={blogPosts[3].date}
          />
          <BlogCard
            image={blogPosts[4].image}
            category={blogPosts[4].category}
            title={blogPosts[4].title}
            description={blogPosts[4].description}
            author={blogPosts[4].author}
            date={blogPosts[4].date}
          />
          <BlogCard
            image={blogPosts[5].image}
            category={blogPosts[5].category}
            title={blogPosts[5].title}
            description={blogPosts[5].description}
            author={blogPosts[5].author}
            date={blogPosts[5].date}
          />
        </div>
      </div>
    </section>
  )
}

export default ArticleSection
