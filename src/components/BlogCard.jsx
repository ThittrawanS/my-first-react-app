import { Link } from "react-router-dom"
import { getPostImagePosition } from "@/lib/getPostImagePosition"

const authorImage =
  "https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"

export function BlogCard({
  id,
  image,
  category,
  title,
  description,
  author,
  date,
}) {
  // กดรูปหรือชื่อบทความแล้วไปหน้าอ่านบทความตาม id
  const postPath = `/post/${id}`

  return (
    <div className="flex flex-col gap-3 lg:gap-4">
      <Link to={postPath} className="block">
        <img
          className="aspect-[343/212] w-full rounded-[16px] object-cover"
          style={{ objectPosition: getPostImagePosition(image) }}
          src={image}
          alt={title}
        />
      </Link>
      <div className="flex flex-col">
        <div className="flex">
          <span className="mb-2 rounded-full bg-[#E5F4D8] px-3 py-1 text-xs font-semibold text-green-700">
            {category}
          </span>
        </div>
        <Link to={postPath}>
          <h2 className="mb-2 line-clamp-3 text-start text-lg leading-snug font-bold text-ink lg:line-clamp-2 lg:text-xl">
            {title}
          </h2>
        </Link>
        <p className="mb-3 line-clamp-2 flex-grow text-sm leading-6 text-stone lg:mb-4 lg:line-clamp-3">
          {description}
        </p>
        <div className="flex items-center text-xs text-stone lg:text-sm">
          <img
            className="mr-2 size-6 rounded-full object-cover lg:size-8"
            src={authorImage}
            alt={author}
          />
          <span>{author}</span>
          <span className="mx-2 text-gray-300">|</span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  )
}
