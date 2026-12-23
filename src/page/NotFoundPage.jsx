import { CircleAlert } from "lucide-react"
import { Link } from "react-router-dom"
import { Footer } from "@/components/Footer"
import { NavBar } from "@/components/NavBar"

// แสดงเมื่อ URL ไม่ตรงกับหน้าใดใน Router
function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-[Poppins,sans-serif] text-ink">
      <NavBar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <CircleAlert className="size-16 text-ink" />
        <h1 className="mt-6 text-xl font-semibold">Page Not Found</h1>
        <Link
          to="/"
          className="mt-6 rounded-full bg-ink px-8 py-3 text-sm font-medium text-white"
        >
          Go To Homepage
        </Link>
      </main>
      <Footer />
    </div>
  )
}

export default NotFoundPage
