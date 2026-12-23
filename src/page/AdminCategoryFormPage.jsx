import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { AdminLayout } from "@/components/AdminLayout"
import { Input } from "@/components/ui/input"
import { getCategories, saveCategories } from "@/lib/adminStorage"

function AdminCategoryFormPage() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  // ถ้ามี categoryId แปลว่ากำลังแก้ไขหมวดหมู่เดิม
  const isEdit = Boolean(categoryId)
  const currentCategory = getCategories().find(
    (category) => String(category.id) === String(categoryId)
  )
  const [name, setName] = useState(currentCategory?.name || "")

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim()) {
      toast.error("Please fill out this field")
      return
    }

    const categories = getCategories()
    // ถ้าแก้ไขให้เปลี่ยนชื่อเดิม ถ้าสร้างใหม่ให้เพิ่มรายการ
    const nextCategories = isEdit
      ? categories.map((category) =>
          String(category.id) === String(categoryId)
            ? { ...category, name: name.trim() }
            : category
        )
      : [...categories, { id: Date.now(), name: name.trim() }]

    saveCategories(nextCategories)

    if (isEdit) {
      toast.success("Saved category", {
        description: "Category has been successfully updated.",
      })
    } else {
      toast.success("Create category", {
        description: "Category has been successfully created.",
      })
    }

    // บันทึกแล้วกลับไปหน้ารายการหมวดหมู่
    navigate("/admin/category-management")
  }

  return (
    <AdminLayout
      title={isEdit ? "Edit category" : "Create category"}
      action={
        <button
          type="submit"
          form="category-form"
          className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white"
        >
          Save
        </button>
      }
    >
      <form id="category-form" className="max-w-xl" onSubmit={handleSubmit}>
        <label className="block text-sm text-stone">
          Category name
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 h-11 rounded-lg bg-white"
          />
        </label>
      </form>
    </AdminLayout>
  )
}

export default AdminCategoryFormPage
