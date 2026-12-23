import { ChevronDown, LogOut, Menu, RotateCcw, User } from "lucide-react"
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
