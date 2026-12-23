import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { loginAdmin } from "@/lib/authStorage"

function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}

    // ถ้ายังไม่กรอกอีเมลหรือรหัสผ่าน ให้ขึ้นข้อความเตือน
    if (!email.trim()) {
      nextErrors.email = "Please fill out this field"
    }

    if (!password) {
      nextErrors.password = "Please fill out this field"
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    // ตรวจบัญชีแอดมิน ถ้าถูกให้เข้าหน้า Article management
    const user = loginAdmin(email.trim(), password)

    // ถ้าอีเมลหรือรหัสผ่านไม่ถูก ให้แจ้งด้วย toast
    if (!user) {
      toast.error("Your password is incorrect or this email doesn't exist", {
        description: "Please try another password or email",
      })
      return
    }

    // login สำเร็จแล้วไปหน้าจัดการบทความ
    navigate("/admin/article-management")
  }

  return (
    <div className="min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <main className="flex justify-center px-4 py-16">
        <div className="w-full max-w-xl rounded-2xl bg-paper px-6 py-10 sm:px-12">
          <p className="text-center text-sm text-orange-400">Admin panel</p>
          <h1 className="mt-2 text-center text-3xl font-semibold">Log in</h1>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            <label className="block text-sm text-stone">
              Email
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email"
                className="mt-2 h-11 rounded-lg bg-white"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </label>
            <label className="block text-sm text-stone">
              Password
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                className="mt-2 h-11 rounded-lg bg-white"
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
              )}
            </label>
            <div className="pt-2 text-center">
              <button
                type="submit"
                className="rounded-full bg-ink px-8 py-2 text-sm font-medium text-white"
              >
                Log in
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default AdminLoginPage
