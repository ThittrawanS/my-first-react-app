const USERS_KEY = "blogUsers"
const SESSION_KEY = "blogUser"

// อ่านรายชื่อสมาชิกที่สมัครไว้ในเครื่อง
export function getUsers() {
  const savedUsers = localStorage.getItem(USERS_KEY)
  return savedUsers ? JSON.parse(savedUsers) : []
}

// บันทึกสมาชิกใหม่ลงเครื่อง
export function saveUser(user) {
  const users = getUsers()
  users.push(user)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// หาสมาชิกจากอีเมล โดยไม่สนตัวพิมพ์เล็กใหญ่
export function findUserByEmail(email) {
  return getUsers().find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  )
}

// ตรวจอีเมลกับรหัสผ่าน ถ้าถูกให้จำว่าเข้าสู่ระบบแล้ว
export function loginUser(email, password) {
  const user = findUserByEmail(email)

  if (!user || user.password !== password) {
    return null
  }

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      name: user.name,
      username: user.username,
      email: user.email,
    })
  )

  return user
}
