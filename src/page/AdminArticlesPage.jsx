import { useEffect, useMemo, useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { AdminLayout } from "@/components/AdminLayout"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  ensureAdminArticles,
  getArticles,
  getCategories,
  saveArticles,
} from "@/lib/adminStorage"

function AdminArticlesPage() {
  const [articles, setArticles] = useState([])
  const [categories, setCategories] = useState([])
  const [keyword, setKeyword] = useState("")
  const [status, setStatus] = useState("")
  const [category, setCategory] = useState("")
  // เก็บบทความที่กำลังจะลบ เพื่อเปิดกล่องยืนยัน
  const [articleToDelete, setArticleToDelete] = useState(null)

  useEffect(() => {
    async function loadArticles() {
      // โหลดบทความและหมวดหมู่ตอนเปิดหน้า
      const loadedArticles = await ensureAdminArticles()
      setArticles(loadedArticles)
      setCategories(getCategories())
    }

    loadArticles()
  }, [])

  // กรองรายการตามคำค้นหา สถานะ และหมวดหมู่
  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchKeyword = article.title
        .toLowerCase()
        .includes(keyword.trim().toLowerCase())
      const matchStatus = status ? article.status === status : true
      const matchCategory = category ? article.category === category : true
      return matchKeyword && matchStatus && matchCategory
    })
  }, [articles, keyword, status, category])

  function handleDelete() {
    // ลบบทความหลังผู้ใช้กดยืนยัน
    const nextArticles = getArticles().filter(
      (article) => article.id !== articleToDelete.id
    )
    saveArticles(nextArticles)
    setArticles(nextArticles)
    setArticleToDelete(null)
    toast.success("Deleted article", {
      description: "The article has been successfully deleted",
    })
  }

  return (
    <AdminLayout
      title="Article management"
      action={
        <Link
          to="/admin/article-management/create"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
        >
          <Plus className="size-4" />
          Create article
        </Link>
      }
    >
      <div className="mb-4 flex flex-col gap-3 lg:flex-row">
        <Input
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Search..."
          className="h-11 rounded-lg bg-white lg:max-w-sm"
        />
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-11 rounded-lg border border-input bg-white px-3 text-sm"
        >
          <option value="">Status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-11 rounded-lg border border-input bg-white px-3 text-sm"
        >
          <option value="">Category</option>
          {categories.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone/15">
        <div className="grid grid-cols-[1fr_120px_120px_80px] bg-paper px-4 py-3 text-sm text-stone">
          <p>Article title</p>
          <p>Category</p>
          <p>Status</p>
          <p></p>
        </div>
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            className="grid grid-cols-[1fr_120px_120px_80px] items-center border-t border-stone/10 px-4 py-3 text-sm"
          >
            <p className="pr-4">{article.title}</p>
            <p>{article.category}</p>
            {/* แสดงสถานะ draft หรือ published */}
            <p className={article.status === "published" ? "text-green-600" : "text-stone"}>
              {article.status === "published" ? "Published" : "Draft"}
            </p>
            <div className="flex items-center gap-2">
              <Link to={`/admin/article-management/edit/${article.id}`} aria-label="Edit article">
                <Pencil className="size-4 text-stone" />
              </Link>
              <button
                type="button"
                aria-label="Delete article"
                onClick={() => setArticleToDelete(article)}
              >
                <Trash2 className="size-4 text-stone" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* กล่องยืนยันก่อนลบบทความ */}
      <AlertDialog
        open={Boolean(articleToDelete)}
        onOpenChange={(open) => {
          if (!open) {
            setArticleToDelete(null)
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete article</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to delete this article?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  )
}

export default AdminArticlesPage
