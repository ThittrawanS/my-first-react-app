import { useEffect, useState } from "react"
import { getAdminUser, subscribeAuth } from "@/lib/authStorage"

// อ่านแอดมินที่ login อยู่ และอัปเดตเมื่อมีการเปลี่ยนแปลง
export function useAdminUser() {
  const [user, setUser] = useState(() => getAdminUser())

  useEffect(() => {
    return subscribeAuth(() => setUser(getAdminUser()))
  }, [])

  return user
}
