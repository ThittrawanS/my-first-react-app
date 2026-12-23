import { useMemo, useState } from "react"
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
import { getCategories, saveCategories } from "@/lib/adminStorage"

function AdminCategoriesPage() {
  const [categories, setCategories] = useState(() => getCategories())
  const [keyword, setKeyword] = useState("")
  // เก็บหมวดหมู่ที่กำลังจะลบ เพื่อเปิดกล่องยืนยัน
  const [categoryToDelete, setCategoryToDelete] = useState(null)

  // กรองหมวดหมู่ตามคำค้นหา
  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name.toLowerCase().includes(keyword.trim().toLowerCase())
    )
  }, [categories, keyword])

  function handleDelete() {
    // ลบหมวดหมู่หลังผู้ใช้กดยืนยัน
    const nextCategories = getCategories().filter(
      (category) => category.id !== categoryToDelete.id
    )
    saveCategories(nextCategories)
    setCategories(nextCategories)
    setCategoryToDelete(null)
    toast.success("Deleted category", {
      description: "The category has been successfully deleted",
    })
  }

  return (
    <AdminLayout
      title="Category management"
      action={
        <Link
          to="/admin/category-management/create"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
        >
          <Plus className="size-4" />
          Create category
        </Link>
      }
    >
      <Input
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="Search..."
        className="mb-4 h-11 max-w-sm rounded-lg bg-white"
      />
      <div className="overflow-hidden rounded-2xl border border-stone/15">
        <div className="bg-paper px-4 py-3 text-sm text-stone">Category</div>
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="flex items-center justify-between border-t border-stone/10 px-4 py-3 text-sm"
          >
            <p>{category.name}</p>
            <div className="flex items-center gap-2">
              <Link
                to={`/admin/category-management/edit/${category.id}`}
                aria-label="Edit category"
              >
                <Pencil className="size-4 text-stone" />
              </Link>
              <button
                type="button"
                aria-label="Delete category"
                onClick={() => setCategoryToDelete(category)}
              >
                <Trash2 className="size-4 text-stone" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* กล่องยืนยันก่อนลบหมวดหมู่ */}
      <AlertDialog
        open={Boolean(categoryToDelete)}
        onOpenChange={(open) => {
          if (!open) {
            setCategoryToDelete(null)
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete category</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to delete this category?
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

export default AdminCategoriesPage
