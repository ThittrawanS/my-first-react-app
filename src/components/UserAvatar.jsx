import { User } from "lucide-react"

// ถ้ายังไม่มีรูป ให้โชว์รูป default
export function UserAvatar({ src, name, className = "size-10" }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || "Profile"}
        className={`${className} rounded-full object-cover`}
      />
    )
  }

  return (
    <div
      className={`${className} flex items-center justify-center rounded-full bg-stone text-white`}
    >
      <User className="size-1/2" />
    </div>
  )
}
