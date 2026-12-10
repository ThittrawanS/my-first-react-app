import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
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
      </div>
    </section>
  )
}

export default ArticleSection
