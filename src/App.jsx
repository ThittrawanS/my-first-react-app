import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"
import HomePage from "./page/HomePage"
import LoginPage from "./page/LoginPage"
import NotFoundPage from "./page/NotFoundPage"
import SignUpPage from "./page/SignUpPage"
import ViewPostPage from "./page/ViewPostPage"

function App() {
  return (
    // BrowserRouter ทำให้เปลี่ยนหน้าได้โดยไม่รีโหลดทั้งเว็บ
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* :postId คือค่าที่เปลี่ยนได้ใน URL เช่น /post/1 */}
        <Route path="/post/:postId" element={<ViewPostPage />} />
        {/* หน้าสมัครสมาชิกและเข้าสู่ระบบ */}
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* ถ้าไม่ตรงกับ route ด้านบน ให้ไปหน้า Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {/* กล่องแจ้งเตือน เช่น ตอนคัดลอกลิงก์สำเร็จ */}
      <Toaster />
    </BrowserRouter>
  )
}

export default App
