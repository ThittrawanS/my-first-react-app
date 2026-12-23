import { useState } from "react"
import { AdminLayout } from "@/components/AdminLayout"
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
import { updateAdminUser } from "@/lib/authStorage"
import { useAdminUser } from "@/lib/useAdminUser"

function AdminResetPasswordPage() {
  const user = useAdminUser()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState({})
  // เปิดกล่องยืนยันก่อนเปลี่ยนรหัสผ่าน
  const [showConfirm, setShowConfirm] = useState(false)

  function validateForm() {
    const nextErrors = {}
    // ตรวจรหัสผ่านปัจจุบัน รหัสใหม่ และช่องยืนยัน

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

    // ข้อมูลครบแล้ว ค่อยเปิดกล่องยืนยัน
    setShowConfirm(true)
  }

  function handleResetPassword() {
    // เปลี่ยนรหัสผ่านหลังผู้ใช้กดยืนยัน
    updateAdminUser({ password: newPassword })
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
    setShowConfirm(false)
  }

  if (!user) {
    return null
  }

  return (
    <AdminLayout
      title="Reset password"
      action={
        <button
          type="submit"
          form="admin-reset-form"
          className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white"
        >
          Reset password
        </button>
      }
    >
      <form
        id="admin-reset-form"
        className="max-w-xl space-y-4"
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
        <label className="block text-sm text-stone">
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
        <label className="block text-sm text-stone">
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
      </form>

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
    </AdminLayout>
  )
}

export default AdminResetPasswordPage
