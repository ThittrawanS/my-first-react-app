import { useState } from "react"
import { Link } from "react-router-dom"
import { MemberSidebar } from "@/components/MemberSidebar"
import { NavBar } from "@/components/NavBar"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { updateCurrentUser } from "@/lib/authStorage"
import { useAuthUser } from "@/lib/useAuthUser"

function ResetPasswordPage() {
  const user = useAuthUser()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState({})
  // เปิดกล่องยืนยันก่อนเปลี่ยนรหัสผ่าน
  const [showConfirm, setShowConfirm] = useState(false)

  function validateForm() {
    const nextErrors = {}

    if (!currentPassword) {
      nextErrors.currentPassword = "Please fill out this field"
    } else if (currentPassword !== user.password) {
      nextErrors.currentPassword = "Current password is incorrect"
    }

    if (!newPassword) {
      nextErrors.newPassword = "Please fill out this field"
    } else if (newPassword.length < 6) {
      nextErrors.newPassword = "Password is too short"
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please fill out this field"
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = "Password does not match"
    }

    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setShowConfirm(true)
  }

  function handleResetPassword() {
    updateCurrentUser({ password: newPassword })
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
    setShowConfirm(false)
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <NavBar />
      <main className="mx-auto flex max-w-6xl gap-10 px-4 py-8 sm:px-6 lg:px-8">
        <MemberSidebar user={user} />
        <section className="w-full max-w-xl">
          <p className="text-sm text-stone">
            <Link to="/profile">{user.name}</Link>
            <span className="mx-2">›</span>
            <span className="font-medium text-ink">Reset password</span>
          </p>
          <form
            className="mt-6 rounded-2xl bg-paper px-6 py-8 sm:px-10"
            onSubmit={handleSubmit}
            noValidate
          >
            <label className="block text-sm text-stone">
              Current password
              <Input
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                placeholder="Current password"
                className="mt-2 h-11 rounded-lg bg-white"
              />
              {errors.currentPassword && (
                <p className="mt-1 text-xs text-red-500">{errors.currentPassword}</p>
              )}
            </label>
            <label className="mt-4 block text-sm text-stone">
              New password
              <Input
                type="password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                placeholder="New password"
                className="mt-2 h-11 rounded-lg bg-white"
              />
              {errors.newPassword && (
                <p className="mt-1 text-xs text-red-500">{errors.newPassword}</p>
              )}
            </label>
            <label className="mt-4 block text-sm text-stone">
              Confirm new password
              <Input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm new password"
                className="mt-2 h-11 rounded-lg bg-white"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>
              )}
            </label>
            <button
              type="submit"
              className="mt-6 rounded-full bg-ink px-8 py-2 text-sm font-medium text-white"
            >
              Reset password
            </button>
          </form>
        </section>
      </main>

      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset password</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to reset your password?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleResetPassword}>Reset</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export default ResetPasswordPage
