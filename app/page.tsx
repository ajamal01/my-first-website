"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Spotlight } from "@/components/ui/spotlight"
import { ContainerTextFlip } from "@/components/ui/container-text-flip"
import ProjectsSection from "@/components/ProjectsSection"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <main className="relative bg-background text-foreground">
      {/* Background with Spotlight and Grid Pattern */}
      <div className="absolute inset-0 antialiased">
        <div
          className={cn(
            "pointer-events-none absolute inset-0 [background-size:40px_40px] select-none",
            "[background-image:linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)]",
          )}
        />

        <Spotlight
          className="-top-40 left-0 md:-top-20 md:left-60"
          fill="white"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4 py-20 md:py-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Badge */}
              <div>
                <Badge variant="outline" className="flex w-fit items-center gap-2 px-3 py-1">
                  <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium">Available for work</span>
                </Badge>
              </div>

              {/* Main Heading */}
              <div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                  Hi, I&apos;m{" "}
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Aslam
                  </span>
                </h1>
              </div>

              {/* Skills Flip Animation */}
              <div className="flex items-center gap-2 text-xl font-medium text-foreground">
                <span>I Build<b></b></span>
                <ContainerTextFlip
                  words={["Networking", "Web Development", "Linux", "Design", "CCTV", "Next.js"]}
                />
              </div>

              {/* Bio */}
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Full-stack developer passionate about building beautiful and functional web experiences.
                I specialize in modern technologies and love creating solutions that make a difference.
                Always eager to learn and collaborate on exciting projects.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 text-lg">
                  <Link href="/projects">View My Work</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="px-8 py-6 text-lg"
                >
                  <Link href="/contact">Contact Me</Link>
                </Button>
              </div>

              {/* Social + Contact Row */}
              <div className="pt-4 space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Button asChild variant="outline" className="px-6 py-5">
                    <a href="https://github.com" target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="px-6 py-5">
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="px-6 py-5">
                    <a href="https://twitter.com" target="_blank" rel="noreferrer">
                      Twitter
                    </a>
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground text-sm">
                  <span>📧 a.esmail0210@gmail.com</span>
                  <span>📍 Mombasa, KE (Remote)</span>
                  <span>✅ open</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative w-full max-w-[550px] aspect-square mx-auto order-1 lg:order-2"
            >
              {/* Subtle glow behind image */}
              <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-3xl -z-10 scale-95" />

              {/* Online badge */}
              <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-background/80 backdrop-blur-sm border border-border/40 flex items-center gap-1.5 px-2 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium">Online</span>
                </Badge>
              </div>

              <Image
                src="/IMG_0616.jpg (1).jpeg"
                alt="Profile Photo"
                fill
                priority
                className="object-cover object-top rounded-2xl shadow-2xl border border-border/40
                           hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>
          </div>
        </div>
      </div>
      <ProjectsSection />
    </main>
  )
}

