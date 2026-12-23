import { useState } from "react"
import ReactMarkdown from "react-markdown"
import { Copy, Facebook, Linkedin, SmilePlus, Twitter, X } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"
import { formatPostDate } from "@/lib/formatPostDate"
import { getPostImagePosition } from "@/lib/getPostImagePosition"

const authorImage =
  "https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"

// งานนี้ยังไม่มีระบบ Login จริง จึงสมมติว่ายังไม่ได้เข้าสู่ระบบ
const isLoggedIn = false

export function ViewPost({ post }) {
  const [comment, setComment] = useState("")
  // เปิด Alert Dialog เมื่อยังไม่ Login แล้วกดไลค์หรือส่งคอมเมนต์
  const [showLoginDialog, setShowLoginDialog] = useState(false)

  function requireLogin() {
    if (!isLoggedIn) {
      setShowLoginDialog(true)
      return true
    }
    return false
  }

  function handleLike() {
    requireLogin()
  }

  function handleSendComment() {
    requireLogin()
  }

  async function handleCopyLink() {
    try {
      // คัดลอกลิงก์หน้านี้ไปไว้ในคลิปบอร์ด
      await navigator.clipboard.writeText(window.location.href)
      // แจ้งผู้ใช้ด้วย Sonner ว่าคัดลอกลิงก์แล้ว
      toast.success("Copied!", {
        description: "This article has been copied to your clipboard.",
      })
    } catch (error) {
      console.error("Error copying link:", error)
    }
  }

  const shareUrl = encodeURIComponent(window.location.href)

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <img
        src={post.image}
        alt={post.title}
        className="h-[220px] w-full rounded-2xl object-cover sm:h-[320px] lg:h-[420px]"
        style={{ objectPosition: getPostImagePosition(post.image) }}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <div className="flex items-center gap-3 text-sm text-stone">
            <span className="rounded-full bg-[#E5F4D8] px-3 py-1 text-xs font-semibold text-green-700">
              {post.category}
            </span>
            <span>{formatPostDate(post.date)}</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-ink">{post.title}</h1>
          <p className="mt-4 text-base leading-7 text-stone">{post.description}</p>

          {/* แปลง Markdown ใน content ให้เป็น HTML */}
          <div className="markdown mt-6 text-ink">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleLike}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink bg-white px-5 py-3 text-sm font-medium"
            >
              <SmilePlus className="size-5" />
              {post.likes}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-full border border-ink bg-white px-5 py-3 text-sm font-medium"
              >
                <Copy className="size-4" />
                Copy
              </button>
              <a
                href={`https://www.facebook.com/share.php?u=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on Facebook"
                className="flex size-11 items-center justify-center rounded-full border border-ink bg-white"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on LinkedIn"
                className="flex size-11 items-center justify-center rounded-full border border-ink bg-white"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href={`https://www.twitter.com/share?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on Twitter"
                className="flex size-11 items-center justify-center rounded-full border border-ink bg-white"
              >
                <Twitter className="size-4" />
              </a>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-semibold text-ink">Comment</h2>
            <Textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="What are your thoughts?"
              className="mt-4 min-h-28 rounded-xl bg-white"
            />
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleSendComment}
                className="rounded-full bg-ink px-6 py-2 text-sm font-medium text-white"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl bg-paper p-6">
          <div className="flex items-center gap-3">
            <img
              src={authorImage}
              alt={post.author}
              className="size-12 rounded-full object-cover"
            />
            <div>
              <p className="text-xs text-stone">Author</p>
              <p className="font-semibold text-ink">{post.author}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-stone">
            I am a pet enthusiast and freelance writer who specializes in animal
            behavior and care. With a deep love for cats, I enjoy sharing
            insights on feline companionship and wellness.
          </p>
          <p className="mt-4 text-sm leading-6 text-stone">
            When I&apos;m not writing, I spends time volunteering at my local
            animal shelter, helping cats find loving homes.
          </p>
        </aside>
      </div>

      {/* แจ้งให้สร้างบัญชีก่อน ถ้ายังไม่ได้ Login */}
      <AlertDialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <AlertDialogContent className="max-w-sm rounded-2xl p-8 text-center">
          <AlertDialogCancel className="absolute top-3 right-3 size-8 rounded-full border-0 bg-transparent p-0 text-stone hover:bg-transparent">
            <X className="size-4" />
            <span className="sr-only">Close</span>
          </AlertDialogCancel>
          <AlertDialogTitle className="text-center text-2xl font-semibold text-ink">
            Create an account to continue
          </AlertDialogTitle>
          <AlertDialogAction className="mx-auto mt-2 h-11 rounded-full bg-ink px-6 text-white hover:bg-ink/90">
            Create account
          </AlertDialogAction>
          <p className="text-sm text-stone">
            Already have an account?{" "}
            <AlertDialogCancel className="inline h-auto border-0 bg-transparent p-0 font-semibold text-ink underline hover:bg-transparent">
              Log in
            </AlertDialogCancel>
          </p>
        </AlertDialogContent>
      </AlertDialog>
    </article>
  )
}
