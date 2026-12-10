import { Github, Linkedin, Mail } from "lucide-react"

const contacts = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "Email", href: "mailto:hello@example.com", icon: Mail },
]

export function Footer() {
  return (
    <footer className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-2xl bg-paper px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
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
        <a href="/" className="text-sm text-stone">
          Home page
        </a>
      </div>
    </footer>
  )
}
