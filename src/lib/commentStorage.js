const COMMENTS_KEY = "blogPostComments"
const LIKES_KEY = "blogPostLikes"

// อ่านข้อมูลทั้งก้อนจากเครื่อง ถ้ายังไม่มีให้ใช้ค่าเริ่มต้น
function readMap(key) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : {}
}

// อ่านคอมเมนต์ของโพสต์นี้
export function getComments(postId) {
  const commentsByPost = readMap(COMMENTS_KEY)
  return commentsByPost[String(postId)] || []
}

// บันทึกคอมเมนต์ใหม่ของสมาชิกที่ login อยู่
export function addComment(postId, comment) {
  const commentsByPost = readMap(COMMENTS_KEY)
  const postKey = String(postId)
  const nextComments = [...(commentsByPost[postKey] || []), comment]
  commentsByPost[postKey] = nextComments
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(commentsByPost))
  return nextComments
}

// อ่านรายชื่อคนที่กดไลค์โพสต์นี้
export function getLikedEmails(postId) {
  const likesByPost = readMap(LIKES_KEY)
  return likesByPost[String(postId)] || []
}

// กดไลค์หรือยกเลิกไลค์ แล้วคืนรายชื่อล่าสุด
export function toggleLike(postId, email) {
  const likesByPost = readMap(LIKES_KEY)
  const postKey = String(postId)
  const likedEmails = likesByPost[postKey] || []
  const alreadyLiked = likedEmails.includes(email)
  const nextLikedEmails = alreadyLiked
    ? likedEmails.filter((item) => item !== email)
    : [...likedEmails, email]

  likesByPost[postKey] = nextLikedEmails
  localStorage.setItem(LIKES_KEY, JSON.stringify(likesByPost))
  return nextLikedEmails
}
