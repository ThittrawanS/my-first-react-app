import { Menu } from "lucide-react"

export function NavBar() {
  return (
    <header className="bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <a href="/" className="text-2xl font-medium tracking-tight text-ink">
          hh.
        </a>
        <button
          type="button"
          aria-label="Open menu"
          className="text-ink lg:hidden"
        >
          <Menu className="size-7" />
        </button>
        <div className="hidden items-center gap-2 sm:gap-3 lg:flex">
          <button
            type="button"
            className="rounded-full border border-stone px-4 py-2 text-sm font-medium text-ink sm:px-6"
          >
            Log in
          </button>
          <button
            type="button"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white sm:px-6"
          >
            Sign up
          </button>
        </div>
      </nav>
    </header>
  )
}
