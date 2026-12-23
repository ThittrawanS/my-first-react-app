import { useEffect, useState } from "react"
import { getSessionUser, subscribeAuth } from "@/lib/authStorage"

// อ่านสมาชิกที่ login อยู่ และอัปเดตเมื่อมีการเปลี่ยนแปลง
export function useAuthUser() {
  const [user, setUser] = useState(() => getSessionUser())

  useEffect(() => {
    return subscribeAuth(() => setUser(getSessionUser()))
  }, [])

  return user
}
