import { useRef, useState } from "react"
import { toast } from "sonner"
import { AdminLayout } from "@/components/AdminLayout"
import { UserAvatar } from "@/components/UserAvatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { findUserByEmail, updateAdminUser } from "@/lib/authStorage"
import { useAdminUser } from "@/lib/useAdminUser"

function AdminProfilePage() {
  // อ่านข้อมูลแอดมินที่ login อยู่ มาใส่ในฟอร์ม
  const user = useAdminUser()
  const fileInputRef = useRef(null)
  const [name, setName] = useState(user?.name || "")
  const [username, setUsername] = useState(user?.username || "")
  const [email, setEmail] = useState(user?.email || "")
  const [bio, setBio] = useState(user?.bio || "")
  const [profileImage, setProfileImage] = useState(user?.profileImage || "")

  function handleUpload(event) {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    // แปลงรูปโปรไฟล์เป็นข้อความ เพื่อเก็บไว้ในเครื่อง
    const reader = new FileReader()
    reader.onload = () => setProfileImage(reader.result)
    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    // ตรวจว่ากรอกข้อมูลครบ และอีเมลถูกต้อง
    if (!name.trim() || !username.trim() || !email.trim()) {
      toast.error("Please fill out this field")
      return
    }

    if (!emailPattern.test(email.trim())) {
      toast.error("Email is invalid")
      return
    }

    // ถ้าอีเมลนี้มีคนอื่นใช้อยู่แล้ว ห้ามบันทึก
    const existingUser = findUserByEmail(email.trim())
    if (
      existingUser &&
      existingUser.email.toLowerCase() !== user.email.toLowerCase()
    ) {
      toast.error("This email is already in use")
      return
    }

    // บันทึกชื่อ อีเมล รูป และ bio ของแอดมิน
    updateAdminUser({
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      bio: bio.trim(),
      profileImage,
    })

    // แจ้งว่าบันทึกโปรไฟล์สำเร็จ
    toast.success("Saved profile", {
      description: "Your profile has been successfully updated",
    })
  }

  if (!user) {
    return null
  }

  return (
    <AdminLayout
      title="Profile"
      action={
        <button
          type="submit"
          form="admin-profile-form"
          className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white"
        >
          Save
        </button>
      }
    >
      <form
        id="admin-profile-form"
        className="max-w-2xl space-y-4"
        onSubmit={handleSubmit}
      >
        <div className="flex items-center gap-4">
          <UserAvatar src={profileImage} name={name} className="size-16" />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-full border border-stone px-4 py-2 text-sm"
          >
            Upload profile picture
          </button>
        </div>
        <label className="block text-sm text-stone">
          Name
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 h-11 rounded-lg bg-white"
          />
        </label>
        <label className="block text-sm text-stone">
          Username
          <Input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="mt-2 h-11 rounded-lg bg-white"
          />
        </label>
        <label className="block text-sm text-stone">
          Email
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 h-11 rounded-lg bg-white"
          />
        </label>
        <label className="block text-sm text-stone">
          Bio (max 120 letters)
          <Textarea
            value={bio}
            maxLength={120}
            onChange={(event) => setBio(event.target.value)}
            className="mt-2 min-h-24 rounded-lg bg-white"
          />
        </label>
      </form>
    </AdminLayout>
  )
}

export default AdminProfilePage
