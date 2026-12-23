const USERS_KEY = "blogUsers"
const SESSION_KEY = "blogUser"
const ADMIN_SESSION_KEY = "blogAdmin"
const AUTH_EVENT = "blog-auth-change"
const ADMIN_EMAIL = "admin@gmail.com"

// แจ้งหน้าอื่นว่าสถานะเข้าสู่ระบบเปลี่ยนแล้ว
function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT))
}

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

// อ่านสมาชิกที่กำลังเข้าสู่ระบบอยู่ จากข้อมูลที่สมัครไว้จริง
export function getSessionUser() {
  const savedSession = localStorage.getItem(SESSION_KEY)
  if (!savedSession) {
    return null
  }

  const session = JSON.parse(savedSession)
  return findUserByEmail(session.email) || null
}

// ตรวจอีเมลกับรหัสผ่าน ถ้าถูกให้จำว่าเข้าสู่ระบบแล้ว
export function loginUser(email, password) {
  const user = findUserByEmail(email)

  if (!user || user.password !== password) {
    return null
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: user.email }))
  notifyAuthChange()
  return user
}

// ออกจากระบบ แล้วลบข้อมูลที่จำไว้
export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
  notifyAuthChange()
}

// อัปเดตข้อมูลสมาชิกที่เข้าสู่ระบบอยู่ เช่น ชื่อ รูป รหัสผ่าน
export function updateCurrentUser(updates) {
  const currentUser = getSessionUser()
  if (!currentUser) {
    return null
  }

  const users = getUsers().map((user) =>
    user.email.toLowerCase() === currentUser.email.toLowerCase()
      ? { ...user, ...updates }
      : user
  )

  localStorage.setItem(USERS_KEY, JSON.stringify(users))

  // ถ้าเปลี่ยนอีเมล ให้จำอีเมลใหม่ใน session ด้วย
  if (updates.email) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email: updates.email }))
  }

  notifyAuthChange()
  return getSessionUser()
}

// ให้ Navbar รู้เมื่อมีการ login, logout หรือแก้โปรไฟล์
export function subscribeAuth(callback) {
  window.addEventListener(AUTH_EVENT, callback)
  return () => window.removeEventListener(AUTH_EVENT, callback)
}

// สร้างบัญชีแอดมินตัวอย่าง ถ้ายังไม่มีในเครื่อง
export function ensureAdminUser() {
  if (findUserByEmail(ADMIN_EMAIL)) {
    return
  }

  saveUser({
    name: "Thompson P.",
    username: "thompson",
    email: ADMIN_EMAIL,
    password: "password123",
    bio: "I am a pet enthusiast and freelance writer who specializes in animal behavior and care.",
    profileImage: "",
    role: "admin",
  })
}

// อ่านแอดมินที่เข้าสู่ระบบอยู่
export function getAdminUser() {
  ensureAdminUser()
  const savedSession = localStorage.getItem(ADMIN_SESSION_KEY)
  if (!savedSession) {
    return null
  }

  const session = JSON.parse(savedSession)
  const user = findUserByEmail(session.email)
  return user?.role === "admin" ? user : null
}

// เข้าสู่ระบบฝั่ง Admin
export function loginAdmin(email, password) {
  ensureAdminUser()
  const user = findUserByEmail(email)

  if (!user || user.password !== password || user.role !== "admin") {
    return null
  }

  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ email: user.email }))
  notifyAuthChange()
  return user
}

// ออกจากระบบฝั่ง Admin
export function logoutAdmin() {
  localStorage.removeItem(ADMIN_SESSION_KEY)
  notifyAuthChange()
}

// อัปเดตโปรไฟล์หรือรหัสผ่านของแอดมิน
export function updateAdminUser(updates) {
  const currentUser = getAdminUser()
  if (!currentUser) {
    return null
  }

  const users = getUsers().map((user) =>
    user.email.toLowerCase() === currentUser.email.toLowerCase()
      ? { ...user, ...updates }
      : user
  )

  localStorage.setItem(USERS_KEY, JSON.stringify(users))

  if (updates.email) {
    localStorage.setItem(
      ADMIN_SESSION_KEY,
      JSON.stringify({ email: updates.email })
    )
  }

  notifyAuthChange()
  return getAdminUser()
}
