import { Navigate } from "react-router-dom"
import { useAuthUser } from "@/lib/useAuthUser"

// ถ้ายังไม่ login ให้ไปหน้าเข้าสู่ระบบก่อน
export function RequireAuth({ children }) {
  const user = useAuthUser()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}
