import { Menu } from "lucide-react"
import { Link } from "react-router-dom"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function NavBar() {
  return (
    <header className="bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-medium tracking-tight text-ink">
          hh.
        </Link>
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
      </nav>
    </header>
  )
}
