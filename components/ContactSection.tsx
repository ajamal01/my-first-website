"use client"

import { useCallback, useState, type ReactNode } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, MapPin, Phone, Globe, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const EMAIL = "a.esmail0210@gmail.com"
const GITHUB = "https://github.com/ajamal01"
const LINKEDIN = "https://www.linkedin.com/in/aslam-jamal-127b06402/"

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex gap-4">
      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
          "border border-border bg-muted/40 dark:bg-muted/20",
        )}
      >
        <Icon className="h-5 w-5 text-muted-foreground" aria-hidden />
      </div>
      <div className="min-w-0 space-y-0.5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <div className="text-sm text-foreground md:text-base">{children}</div>
      </div>
    </div>
  )
}

export default function ContactSection() {
  const [showCallOptions, setShowCallOptions] = useState(false)

  const onSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const subject = String(data.get("subject") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()

    const body = [
      name && `Name: ${name}`,
      email && `Email: ${email}`,
      "",
      message || "(No message)",
    ]
      .filter(Boolean)
      .join("\n")

    const href = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject || "Portfolio contact")}&body=${encodeURIComponent(body)}`
    window.open(href, "_blank")
  }, [])

  return (
    <motion.section
      id="contact"
      className="relative z-10 border-t border-border/40 py-24 px-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Get In Touch</h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Wherever you are in the world, let&apos;s work together on your next project.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div className="space-y-10">
            <div className="space-y-6">
              <ContactRow icon={Mail} label="Email">
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-medium underline-offset-4 hover:text-primary hover:underline"
                >
                  {EMAIL}
                </a>
              </ContactRow>
              <ContactRow icon={Phone} label="Phone">
                {!showCallOptions ? (
                  <button 
                    onClick={() => setShowCallOptions(true)}
                    className="font-medium hover:text-primary hover:underline underline-offset-4"
                  >
                    +254790861080
                  </button>
                ) : (
                  <div className="flex items-center gap-3 animate-in fade-in zoom-in duration-200">
                    <a
                      href="https://wa.me/254790861080"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-600 hover:text-green-500 bg-green-500/10 px-2.5 py-1.5 rounded-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                      WhatsApp
                    </a>
                    <a
                      href="tel:+254790861080"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-500 bg-blue-500/10 px-2.5 py-1.5 rounded-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden />
                      Normal Call
                    </a>
                  </div>
                )}
              </ContactRow>
              <ContactRow icon={MapPin} label="Location">
                Mombasa, KE (Remote)
              </ContactRow>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground">Follow me</p>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm" className="rounded-full px-4">
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="rounded-full px-4">
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="rounded-full px-4">
                  <a href="https://ajamal.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5" />
                    Website
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8",
              "shadow-sm backdrop-blur-sm",
            )}
          >
            <h3 className="text-lg font-semibold mb-6">Send a message</h3>
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className={cn(
                    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm",
                    "text-foreground placeholder:text-muted-foreground",
                    "outline-none transition-[color,box-shadow]",
                    "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
                    "dark:bg-input/30",
                  )}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="your.email@example.com"
                  className={cn(
                    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm",
                    "text-foreground placeholder:text-muted-foreground",
                    "outline-none transition-[color,box-shadow]",
                    "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
                    "dark:bg-input/30",
                  )}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-sm font-medium">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  className={cn(
                    "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm",
                    "text-foreground placeholder:text-muted-foreground",
                    "outline-none transition-[color,box-shadow]",
                    "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
                    "dark:bg-input/30",
                  )}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className={cn(
                    "w-full resize-y min-h-[120px] rounded-lg border border-border bg-background px-3 py-2.5 text-sm",
                    "text-foreground placeholder:text-muted-foreground",
                    "outline-none transition-[color,box-shadow]",
                    "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
                    "dark:bg-input/30",
                  )}
                />
              </div>
              <Button
                type="submit"
                className="w-full h-11 text-base font-medium bg-foreground text-background hover:bg-foreground/90"
              >
                Send via Gmail
              </Button>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
