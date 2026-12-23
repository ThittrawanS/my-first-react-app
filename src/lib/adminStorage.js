import axios from "axios"

// ชื่อกล่องเก็บข้อมูลในเครื่อง
const ARTICLES_KEY = "blogAdminArticles"
const CATEGORIES_KEY = "blogAdminCategories"
const NOTIFICATIONS_KEY = "blogAdminNotifications"

const defaultCategories = [
  { id: 1, name: "Cat" },
  { id: 2, name: "General" },
  { id: 3, name: "Inspiration" },
]

const defaultNotifications = [
  {
    id: 1,
    name: "Jacob Lash",
    text: "Comment on the article you have commented on.",
    time: "12 September 2024 at 18:30",
    read: false,
  },
  {
    id: 2,
    name: "Thompson P.",
    text: "Published new article.",
    time: "2 hours ago",
    read: false,
  },
]

// อ่านรายการจากเครื่อง ถ้ายังไม่มีให้ใช้ค่าเริ่มต้น
function readList(key, fallback) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : fallback
}

// บันทึกรายการลงเครื่อง
function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list))
}

// อ่านหมวดหมู่ ถ้ายังไม่มีให้สร้าง Cat, General, Inspiration
export function getCategories() {
  const categories = readList(CATEGORIES_KEY, null)
  if (categories) {
    return categories
  }

  saveList(CATEGORIES_KEY, defaultCategories)
  return defaultCategories
}

// บันทึกหมวดหมู่หลังสร้าง แก้ไข หรือลบ
export function saveCategories(categories) {
  saveList(CATEGORIES_KEY, categories)
}

// อ่านบทความที่แอดมินจัดการอยู่
export function getArticles() {
  return readList(ARTICLES_KEY, [])
}

// บันทึกบทความหลังสร้าง แก้ไข หรือลบ
export function saveArticles(articles) {
  saveList(ARTICLES_KEY, articles)
}

// อ่านแจ้งเตือน ถ้ายังไม่มีให้ใช้ข้อมูลตัวอย่าง
export function getNotifications() {
  const notifications = readList(NOTIFICATIONS_KEY, null)
  if (notifications) {
    // ถ้าข้อมูลเก่ายังไม่มีเวลา ให้เติมจากรายการตัวอย่าง
    return notifications.map((item) => {
      const fallback = defaultNotifications.find((entry) => entry.id === item.id)
      return { ...item, time: item.time || fallback?.time || "" }
    })
  }

  saveList(NOTIFICATIONS_KEY, defaultNotifications)
  return defaultNotifications
}

// บันทึกสถานะแจ้งเตือนหลังกด View
export function saveNotifications(notifications) {
  saveList(NOTIFICATIONS_KEY, notifications)
}

// ดึงบทความจาก Server มาเก็บในเครื่องครั้งแรก เพื่อให้หน้า Admin มีรายการให้ดู
export async function ensureAdminArticles() {
  getCategories()
  getNotifications()

  if (getArticles().length > 0) {
    return getArticles()
  }

  try {
    const response = await axios.get(
      "https://blog-post-project-api.vercel.app/posts?page=1&limit=6"
    )
    const articles = response.data.posts.map((post, index) => ({
      ...post,
      status: index === 0 ? "draft" : "published",
    }))
    saveArticles(articles)
    return articles
  } catch (error) {
    console.error("Error fetching admin articles:", error)
    saveArticles([])
    return []
  }
}
