import {
  Bell,
  ExternalLink,
  Folder,
  LogOut,
  Newspaper,
  RotateCcw,
  User,
} from "lucide-react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { logoutAdmin } from "@/lib/authStorage"

// เมนูด้านซ้าย สำหรับไปหน้าต่าง ๆ ใน Admin
const menuItems = [
  { to: "/admin/article-management", label: "Article management", icon: Newspaper },
  { to: "/admin/category-management", label: "Category management", icon: Folder },
  { to: "/admin/profile", label: "Profile", icon: User },
  { to: "/admin/notification", label: "Notification", icon: Bell },
  { to: "/admin/reset-password", label: "Reset password", icon: RotateCcw },
]

export function AdminLayout({ title, action, children }) {
  const location = useLocation()
  const navigate = useNavigate()

  function handleLogout() {
    logoutAdmin()
    // ออกจากระบบแล้วกลับหน้า login ของแอดมิน
    navigate("/admin/login")
  }

  return (
    <div className="flex min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <aside className="flex w-60 shrink-0 flex-col border-r border-stone/15 bg-paper px-4 py-6">
        <Link to="/admin/article-management" className="text-2xl font-medium">
          hh.
        </Link>
        <p className="mt-1 text-sm text-orange-400">Admin panel</p>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            // ไฮไลต์เมนูของหน้าที่เปิดอยู่
            const isActive = location.pathname.startsWith(item.to)

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                  isActive ? "bg-white font-medium text-ink" : "text-stone"
                }`}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="mt-6 flex flex-col gap-1 border-t border-stone/15 pt-4">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone"
          >
            <ExternalLink className="size-4" />
            hh. website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-stone"
          >
            <LogOut className="size-4" />
            Log out
          </button>
        </div>
      </aside>
      <main className="flex-1 px-6 py-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">{title}</h1>
          {action}
        </div>
        {children}
      </main>
    </div>
  )
}
