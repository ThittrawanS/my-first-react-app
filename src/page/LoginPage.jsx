import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { NavBar } from "@/components/NavBar"
import { Input } from "@/components/ui/input"
import { loginUser } from "@/lib/authStorage"

function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}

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

    const user = loginUser(email.trim(), password)

    // ถ้าอีเมลหรือรหัสผ่านไม่ถูก ให้แจ้งด้วย toast ตามแบบในโจทย์
    if (!user) {
      toast.error("Your password is incorrect or this email doesn't exist", {
        description: "Please try another password or email",
      })
      return
    }

    navigate("/")
  }

  return (
    <div className="min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <NavBar />
      <main className="flex justify-center px-4 py-16">
        <div className="w-full max-w-xl rounded-2xl bg-paper px-6 py-10 sm:px-12">
          <h1 className="text-center text-3xl font-semibold">Log in</h1>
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
          <p className="mt-6 text-center text-sm text-stone">
            Don't have any account?{" "}
            <Link to="/signup" className="font-semibold text-ink underline">
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}

export default LoginPage
