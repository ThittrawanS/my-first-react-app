import { useState } from "react"
import { AdminLayout } from "@/components/AdminLayout"
import { UserAvatar } from "@/components/UserAvatar"
import { getNotifications, saveNotifications } from "@/lib/adminStorage"

function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState(() => getNotifications())
  // เก็บรายการที่เพิ่งกด View เพื่อโชว์รายละเอียด
  const [openedId, setOpenedId] = useState(null)

  function handleView(notification) {
    // กด View แล้วสลับสถานะอ่านแล้ว / ยังไม่อ่าน
    const nextNotifications = notifications.map((item) =>
      item.id === notification.id ? { ...item, read: !item.read } : item
    )
    saveNotifications(nextNotifications)
    setNotifications(nextNotifications)
    setOpenedId(notification.id)
  }

  return (
    <AdminLayout title="Notification">
      <div className="overflow-hidden rounded-2xl border border-stone/15">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="flex items-start justify-between gap-4 border-t border-stone/10 px-4 py-4 first:border-t-0"
          >
            <div className="flex items-start gap-3">
              <UserAvatar name={notification.name} className="size-10" />
              <div>
                <p className="text-sm">
                  <span className="font-medium">{notification.name}</span>{" "}
                  {notification.text}
                </p>
                {/* แสดงเวลาของแจ้งเตือน */}
                {notification.time ? (
                  <p className="mt-1 text-xs text-orange-500">{notification.time}</p>
                ) : null}
                {/* แสดงว่าอ่านแล้ว หรือยังไม่อ่าน */}
                <p className="mt-1 text-xs text-stone">
                  {notification.read ? "Read" : "Unread"}
                </p>
                {openedId === notification.id && (
                  <p className="mt-2 text-sm text-stone">{notification.text}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* จุดส้ม บอกว่ายังไม่อ่าน */}
              {!notification.read ? (
                <span className="size-2 rounded-full bg-orange-400" />
              ) : null}
              <button
                type="button"
                onClick={() => handleView(notification)}
                className="rounded-full border border-stone px-3 py-1 text-sm"
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  )
}

export default AdminNotificationsPage
