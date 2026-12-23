import { Bell, ChevronDown, LogOut, Menu, RotateCcw, User } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { UserAvatar } from "@/components/UserAvatar"
import { logoutUser } from "@/lib/authStorage"
import { useAuthUser } from "@/lib/useAuthUser"

// รายการแจ้งเตือนตัวอย่าง สำหรับกดดูจาก Navbar
const notifications = [
  {
    id: 1,
    name: "Thompson P.",
    text: "Published new article.",
    time: "2 hours ago",
  },
  {
    id: 2,
    name: "Jacob Lash",
    text: "Comment on the article you have commented on.",
    time: "12 September 2024 at 18:30",
  },
]

function NotificationBell({ widthClass }) {
  return (
    <DropdownMenu>
      {/* กดกระดิ่งแล้วเปิดรายการแจ้งเตือน */}
      <DropdownMenuTrigger
        aria-label="Open notifications"
        className="relative text-ink"
      >
        <Bell className="size-5" />
        {/* จุดแดง บอกว่ามีแจ้งเตือนใหม่ */}
        <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-red-500" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className={`${widthClass} p-3`}>
        {notifications.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 border-b border-stone/10 px-2 py-3 last:border-b-0"
          >
            <UserAvatar name={item.name} className="size-8" />
            <div>
              <p className="text-sm text-ink">
                <span className="font-medium">{item.name}</span> {item.text}
              </p>
              <p className="mt-1 text-xs text-orange-500">{item.time}</p>
            </div>
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function NavBar() {
  const user = useAuthUser()
  const navigate = useNavigate()

  function handleLogout() {
    logoutUser()
    // ออกจากระบบแล้วกลับหน้าแรก
    navigate("/")
  }

  return (
    <header className="bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-medium tracking-tight text-ink">
          hh.
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              <NotificationBell widthClass="w-80" />
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 text-sm text-ink">
                  <UserAvatar src={user.profileImage} name={user.name} className="size-8" />
                  <span>{user.name}</span>
                  <ChevronDown className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 p-2">
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="flex items-center gap-2">
                      <User className="size-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/reset-password" className="flex items-center gap-2">
                      <RotateCcw className="size-4" />
                      Reset password
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2">
                    <LogOut className="size-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center gap-3 lg:hidden">
              <UserAvatar src={user.profileImage} name={user.name} className="size-8" />
              <span className="max-w-28 truncate text-sm text-ink">{user.name}</span>
              <NotificationBell widthClass="w-72" />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open menu"
                className="text-ink lg:hidden"
              >
                <Menu className="size-7" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="flex w-56 flex-col gap-1 p-3">
                <DropdownMenuItem asChild>
                  <Link to="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/reset-password">Reset password</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open menu"
                className="text-ink lg:hidden"
              >
                <Menu className="size-7" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="flex w-72 flex-col gap-3 p-4">
                <DropdownMenuItem asChild className="justify-center rounded-full border border-ink px-4 py-3 text-sm font-medium text-ink focus:bg-white">
                  <Link to="/login">Log in</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="justify-center rounded-full bg-ink px-4 py-3 text-sm font-medium text-white focus:bg-ink focus:text-white">
                  <Link to="/signup">Sign up</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="hidden items-center gap-2 sm:gap-3 lg:flex">
              {/* กดแล้วไปหน้าเข้าสู่ระบบ */}
              <Link
                to="/login"
                className="rounded-full border border-stone px-4 py-2 text-sm font-medium text-ink sm:px-6"
              >
                Log in
              </Link>
              {/* กดแล้วไปหน้าสมัครสมาชิก */}
              <Link
                to="/signup"
                className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white sm:px-6"
              >
                Sign up
              </Link>
            </div>
          </>
        )}
      </nav>
    </header>
  )
}
