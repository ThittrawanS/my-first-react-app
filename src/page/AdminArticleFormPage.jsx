import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { AdminLayout } from "@/components/AdminLayout"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  ensureAdminArticles,
  getArticles,
  getCategories,
  saveArticles,
} from "@/lib/adminStorage"

function AdminArticleFormPage() {
  const { articleId, postId } = useParams()
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  // ใช้ได้ทั้ง postId จาก path ใหม่ และ articleId จาก path เดิม
  const currentArticleId = postId || articleId
  // ถ้ามีรหัสบทความ แปลว่ากำลังแก้ไขบทความเดิม
  const isEdit = Boolean(currentArticleId)
  const [categories, setCategories] = useState([])
  const [image, setImage] = useState("")
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [content, setContent] = useState("")

  useEffect(() => {
    async function loadForm() {
      await ensureAdminArticles()
      const loadedCategories = getCategories()
      setCategories(loadedCategories)
      setCategory(loadedCategories[0]?.name || "")

      // หน้าสร้างใหม่ ไม่ต้องโหลดข้อมูลเดิม
      if (!currentArticleId) {
        return
      }

      const article = getArticles().find(
        (item) => String(item.id) === String(currentArticleId)
      )
      if (!article) {
        return
      }

      setImage(article.image || "")
      setTitle(article.title || "")
      setCategory(article.category || "")
      setDescription(article.description || "")
      setContent(article.content || "")
    }

    loadForm()
  }, [currentArticleId])

  function handleUpload(event) {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    // แปลงรูปเป็นข้อความ เพื่อเก็บ thumbnail ไว้ในเครื่อง
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result)
    reader.readAsDataURL(file)
  }

  // บันทึกบทความเป็น draft หรือ published
  function saveArticle(status) {
    if (!title.trim() || !category || !description.trim() || !content.trim()) {
      toast.error("Please fill out this field")
      return
    }

    const articles = getArticles()
    const nextArticle = {
      id: isEdit ? Number(currentArticleId) || currentArticleId : Date.now(),
      image,
      title: title.trim(),
      category,
      description: description.trim(),
      content: content.trim(),
      author: "Thompson P.",
      date: new Date().toISOString(),
      likes: 0,
      status,
    }

    // ถ้าแก้ไขให้แทนที่รายการเดิม ถ้าสร้างใหม่ให้ใส่ไว้ด้านบน
    const nextArticles = isEdit
      ? articles.map((article) =>
          String(article.id) === String(currentArticleId)
            ? { ...article, ...nextArticle, id: article.id }
            : article
        )
      : [nextArticle, ...articles]

    saveArticles(nextArticles)

    if (isEdit) {
      toast.success("Saved article", {
        description:
          status === "draft"
            ? "This article is saved as draft"
            : "This article is published",
      })
    } else if (status === "draft") {
      toast.success("Create article and saved as draft", {
        description: "You can publish article later",
      })
    } else {
      toast.success("Create article and published", {
        description: "Your article has been successfully published",
      })
    }

    // บันทึกแล้วกลับไปหน้ารายการบทความ
    navigate("/admin/article-management")
  }

  return (
    <AdminLayout
      title={isEdit ? "Edit article" : "Create article"}
      action={
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => saveArticle("draft")}
            className="rounded-full border border-ink px-4 py-2 text-sm font-medium"
          >
            Save as draft
          </button>
          <button
            type="button"
            onClick={() => saveArticle("published")}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
          >
            Save and publish
          </button>
        </div>
      }
    >
      <form className="max-w-3xl space-y-5" onSubmit={(event) => event.preventDefault()}>
        <div>
          {image ? (
            <img
              src={image}
              alt="Thumbnail"
              className="mb-3 h-40 w-full rounded-xl object-cover"
            />
          ) : null}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-full border border-stone px-4 py-2 text-sm"
          >
            Upload thumbnail
          </button>
        </div>
        <label className="block text-sm text-stone">
          Title
          <Input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="mt-2 h-11 rounded-lg bg-white"
          />
        </label>
        <label className="block text-sm text-stone">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-input bg-white px-3 text-sm text-ink"
          >
            {categories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-stone">
          Introduction
          <Textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="mt-2 min-h-24 rounded-lg bg-white"
          />
        </label>
        <label className="block text-sm text-stone">
          Content
          <Textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="mt-2 min-h-48 rounded-lg bg-white"
          />
        </label>
      </form>
    </AdminLayout>
  )
}

export default AdminArticleFormPage
