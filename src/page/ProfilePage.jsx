import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { MemberSidebar } from "@/components/MemberSidebar"
import { NavBar } from "@/components/NavBar"
import { UserAvatar } from "@/components/UserAvatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { findUserByEmail, updateCurrentUser } from "@/lib/authStorage"
import { useAuthUser } from "@/lib/useAuthUser"

function ProfilePage() {
  const user = useAuthUser()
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

    // แปลงรูปเป็นข้อความ เพื่อเก็บไว้ในเครื่อง
    const reader = new FileReader()
    reader.onload = () => setProfileImage(reader.result)
    reader.readAsDataURL(file)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!name.trim() || !username.trim() || !email.trim()) {
      toast.error("Please fill out this field")
      return
    }

    if (!emailPattern.test(email.trim())) {
      toast.error("Email is invalid")
      return
    }

    const existingUser = findUserByEmail(email.trim())
    if (existingUser && existingUser.email.toLowerCase() !== user.email.toLowerCase()) {
      toast.error("This email is already in use")
      return
    }

    updateCurrentUser({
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
    <div className="min-h-screen bg-white font-[Poppins,sans-serif] text-ink">
      <NavBar />
      <main className="mx-auto flex max-w-6xl gap-10 px-4 py-8 sm:px-6 lg:px-8">
        <MemberSidebar user={user} />
        <section className="w-full max-w-xl">
          <p className="text-sm text-stone">
            <Link to="/profile">{user.name}</Link>
            <span className="mx-2">›</span>
            <span className="font-medium text-ink">Profile</span>
          </p>
          <form
            className="mt-6 rounded-2xl bg-paper px-6 py-8 sm:px-10"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col items-center">
              <UserAvatar
                src={profileImage}
                name={name}
                className="size-24"
              />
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
                className="mt-4 rounded-full border border-stone px-4 py-2 text-sm text-ink"
              >
                Upload profile picture
              </button>
            </div>
            <label className="mt-6 block text-sm text-stone">
              Name
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 h-11 rounded-lg bg-white"
              />
            </label>
            <label className="mt-4 block text-sm text-stone">
              Username
              <Input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="mt-2 h-11 rounded-lg bg-white"
              />
            </label>
            <label className="mt-4 block text-sm text-stone">
              Email
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 h-11 rounded-lg bg-white"
              />
            </label>
            <label className="mt-4 block text-sm text-stone">
              Bio (max 120 letters)
              <Textarea
                value={bio}
                maxLength={120}
                onChange={(event) => setBio(event.target.value)}
                placeholder="Placeholder"
                className="mt-2 min-h-24 rounded-lg bg-white"
              />
            </label>
            <button
              type="submit"
              className="mt-6 rounded-full bg-ink px-8 py-2 text-sm font-medium text-white"
            >
              Save
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}

export default ProfilePage
