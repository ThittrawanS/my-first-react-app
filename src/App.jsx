import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { Toaster } from "@/components/ui/sonner"
import { RequireAuth } from "@/components/RequireAuth"
import { RequireAdmin } from "@/components/RequireAdmin"
import AdminArticleFormPage from "./page/AdminArticleFormPage"
import AdminArticlesPage from "./page/AdminArticlesPage"
import AdminCategoriesPage from "./page/AdminCategoriesPage"
import AdminCategoryFormPage from "./page/AdminCategoryFormPage"
import AdminLoginPage from "./page/AdminLoginPage"
import AdminNotificationsPage from "./page/AdminNotificationsPage"
import AdminProfilePage from "./page/AdminProfilePage"
import AdminResetPasswordPage from "./page/AdminResetPasswordPage"
import HomePage from "./page/HomePage"
import LoginPage from "./page/LoginPage"
import NotFoundPage from "./page/NotFoundPage"
import ProfilePage from "./page/ProfilePage"
import ResetPasswordPage from "./page/ResetPasswordPage"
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
        {/* หน้าสมาชิก ต้องเข้าสู่ระบบก่อน */}
        <Route
          path="/profile"
          element={
            <RequireAuth>
              <ProfilePage />
            </RequireAuth>
          }
        />
        <Route
          path="/reset-password"
          element={
            <RequireAuth>
              <ResetPasswordPage />
            </RequireAuth>
          }
        />
        {/* หน้า Admin ต้อง login แอดมินก่อน ยกเว้นหน้า login */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<Navigate to="/admin/article-management" replace />} />
        {/* path ชุดนี้ให้ตรงกับหน้า Admin ใน GitHub */}
        <Route
          path="/admin/article-management"
          element={
            <RequireAdmin>
              <AdminArticlesPage />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/article-management/create"
          element={
            <RequireAdmin>
              <AdminArticleFormPage />
            </RequireAdmin>
          }
        />
        {/* :postId คือรหัสบทความที่กำลังแก้ไข */}
        <Route
          path="/admin/article-management/edit/:postId"
          element={
            <RequireAdmin>
              <AdminArticleFormPage />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/category-management"
          element={
            <RequireAdmin>
              <AdminCategoriesPage />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/category-management/create"
          element={
            <RequireAdmin>
              <AdminCategoryFormPage />
            </RequireAdmin>
          }
        />
        {/* :categoryId คือรหัสหมวดหมู่ที่กำลังแก้ไข */}
        <Route
          path="/admin/category-management/edit/:categoryId"
          element={
            <RequireAdmin>
              <AdminCategoryFormPage />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <RequireAdmin>
              <AdminProfilePage />
            </RequireAdmin>
          }
        />
        <Route
          path="/admin/notification"
          element={
            <RequireAdmin>
              <AdminNotificationsPage />
            </RequireAdmin>
          }
        />
        {/* path เดิมยังเปิดได้ โดยพาไป path ใหม่ */}
        <Route path="/admin/articles" element={<Navigate to="/admin/article-management" replace />} />
        <Route path="/admin/articles/create" element={<Navigate to="/admin/article-management/create" replace />} />
        <Route
          path="/admin/articles/:articleId/edit"
          element={
            <RequireAdmin>
              <AdminArticleFormPage />
            </RequireAdmin>
          }
        />
        <Route path="/admin/categories" element={<Navigate to="/admin/category-management" replace />} />
        <Route path="/admin/categories/create" element={<Navigate to="/admin/category-management/create" replace />} />
        <Route
          path="/admin/categories/:categoryId/edit"
          element={
            <RequireAdmin>
              <AdminCategoryFormPage />
            </RequireAdmin>
          }
        />
        <Route path="/admin/notifications" element={<Navigate to="/admin/notification" replace />} />
        <Route
          path="/admin/reset-password"
          element={
            <RequireAdmin>
              <AdminResetPasswordPage />
            </RequireAdmin>
          }
        />
        {/* ถ้าไม่ตรงกับ route ด้านบน ให้ไปหน้า Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {/* กล่องแจ้งเตือน เช่น ตอนคัดลอกลิงก์สำเร็จ */}
      <Toaster />
    </BrowserRouter>
  )
}

export default App
