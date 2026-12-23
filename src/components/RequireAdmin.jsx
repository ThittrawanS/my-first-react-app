import { Navigate } from "react-router-dom"
import { useAdminUser } from "@/lib/useAdminUser"

// ถ้ายังไม่ login ฝั่ง Admin ให้ไปหน้าเข้าสู่ระบบของแอดมิน
export function RequireAdmin({ children }) {
  const user = useAdminUser()

  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
