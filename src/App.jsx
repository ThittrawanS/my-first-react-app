import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./page/HomePage"
import NotFoundPage from "./page/NotFoundPage"
import ViewPostPage from "./page/ViewPostPage"

function App() {
  return (
    // BrowserRouter ทำให้เปลี่ยนหน้าได้โดยไม่รีโหลดทั้งเว็บ
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* :postId คือค่าที่เปลี่ยนได้ใน URL เช่น /post/1 */}
        <Route path="/post/:postId" element={<ViewPostPage />} />
        {/* ถ้าไม่ตรงกับ route ด้านบน ให้ไปหน้า Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
