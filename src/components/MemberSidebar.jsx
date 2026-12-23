import { Link, useLocation } from "react-router-dom"
import { UserAvatar } from "@/components/UserAvatar"

export function MemberSidebar({ user }) {
  const location = useLocation()
  const isProfile = location.pathname === "/profile"
  const isResetPassword = location.pathname === "/reset-password"

  return (
    <aside className="hidden w-56 shrink-0 lg:block">
      <div className="flex items-center gap-3 border-b border-stone/20 pb-4">
        <UserAvatar src={user.profileImage} name={user.name} className="size-10" />
        <p className="font-medium text-ink">{user.name}</p>
      </div>
      <nav className="mt-4 flex flex-col gap-1">
        {/* กดแล้วไปหน้าโปรไฟล์ */}
        <Link
          to="/profile"
          className={`rounded-lg px-3 py-2 text-sm ${
            isProfile ? "bg-paper font-medium text-ink" : "text-stone"
          }`}
        >
          Profile
        </Link>
        {/* กดแล้วไปหน้าเปลี่ยนรหัสผ่าน */}
        <Link
          to="/reset-password"
          className={`rounded-lg px-3 py-2 text-sm ${
            isResetPassword ? "bg-paper font-medium text-ink" : "text-stone"
          }`}
        >
          Reset password
        </Link>
      </nav>
    </aside>
  )
}
