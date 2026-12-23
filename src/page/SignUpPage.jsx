import { useState } from "react"
import { CircleCheck } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { NavBar } from "@/components/NavBar"
import { Input } from "@/components/ui/input"
import { findUserByEmail, saveUser } from "@/lib/authStorage"

function SignUpPage() {
  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})
  // true เมื่อสมัครสมาชิกสำเร็จ แล้วโชว์หน้า Registration success
  const [isSuccess, setIsSuccess] = useState(false)

  function validateForm() {
    const nextErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!name.trim()) {
      nextErrors.name = "Please fill out this field"
    }

    if (!username.trim()) {
      nextErrors.username = "Please fill out this field"
    }

    if (!email.trim()) {
      nextErrors.email = "Please fill out this field"
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Email is invalid"
    } else if (findUserByEmail(email.trim())) {
      nextErrors.email = "This email is already in use"
    }

    if (!password) {
      nextErrors.password = "Please fill out this field"
    } else if (password.length < 6) {
      nextErrors.password = "Password is too short"
    }

    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)

    // ถ้ามีช่องผิด ให้หยุด ยังไม่บันทึกสมาชิก
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    saveUser({
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      password,
      bio: "",
      profileImage: "",
    })
    setIsSuccess(true)
  }

  return (
    <div className="min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <NavBar />
      <main className="flex justify-center px-4 py-16">
        <div className="w-full max-w-xl rounded-2xl bg-paper px-6 py-10 sm:px-12">
          {isSuccess ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CircleCheck className="size-16 fill-green-600 text-white" />
              <h1 className="mt-6 text-3xl font-semibold">Registration success</h1>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="mt-8 rounded-full bg-ink px-8 py-2 text-sm font-medium text-white"
              >
                Continue
              </button>
            </div>
          ) : (
            <>
              <h1 className="text-center text-3xl font-semibold">Sign up</h1>
              <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
                <label className="block text-sm text-stone">
                  Name
                  <Input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Full name"
                    className="mt-2 h-11 rounded-lg bg-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                  )}
                </label>
                <label className="block text-sm text-stone">
                  Username
                  <Input
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="username"
                    className="mt-2 h-11 rounded-lg bg-white"
                  />
                  {errors.username && (
                    <p className="mt-1 text-xs text-red-500">{errors.username}</p>
                  )}
                </label>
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
                    Sign up
                  </button>
                </div>
              </form>
              <p className="mt-6 text-center text-sm text-stone">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-ink underline">
                  Log in
                </Link>
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default SignUpPage
