import { Github, Linkedin, Mail } from "lucide-react"
import { Link } from "react-router-dom"

const contacts = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "Email", href: "mailto:hello@example.com", icon: Mail },
]

export function Footer() {
  return (
    <footer className="px-4 pb-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 rounded-b-2xl bg-paper px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:rounded-2xl lg:py-5">
        <div className="flex items-center gap-4">
          <p className="text-sm text-stone">Get in touch</p>
          <div className="flex items-center gap-2">
            {contacts.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex size-8 items-center justify-center rounded-full bg-ink text-white"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <Link to="/" className="text-sm text-stone underline lg:no-underline">
          Home page
        </Link>
      </div>
    </footer>
  )
}
