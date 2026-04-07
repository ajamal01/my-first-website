"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { IconBrandGithub, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react"
import { Spotlight } from "@/components/ui/spotlight"
import { ContainerTextFlip } from "@/components/ui/container-text-flip"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <main className="relative">
      {/* Background with Spotlight and Grid Pattern */}
      <div className="absolute inset-0 bg-black antialiased">
        <div
          className={cn(
            "pointer-events-none absolute inset-0 [background-size:40px_40px] select-none",
            "[background-image:linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)]",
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
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
                  Hi, I&apos;m{" "}
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Aslam
                  </span>
                </h1>
              </div>

              {/* Skills Flip Animation */}
              <div className="flex items-center gap-2 text-xl font-medium text-neutral-200">
                <span>I Build<b></b></span>
                <ContainerTextFlip
                  words={["Networking", "Web Development", "Linux", "Design", "CCTV", "Next.js"]}
                />
              </div>

              {/* Bio */}
              <p className="text-lg text-neutral-300 max-w-lg leading-relaxed">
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
                  className="border-neutral-600 text-white hover:bg-neutral-900 px-8 py-6 text-lg"
                >
                  <Link href="/contact">Contact Me</Link>
                </Button>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 pt-4">
                <Link
                  href="#"
                  className="p-2 rounded-full border border-neutral-600 hover:border-neutral-400 transition-colors"
                >
                  <IconBrandGithub className="h-5 w-5 text-neutral-300 hover:text-white" />
                </Link>
                <Link
                  href="#"
                  className="p-2 rounded-full border border-neutral-600 hover:border-neutral-400 transition-colors"
                >
                  <IconBrandLinkedin className="h-5 w-5 text-neutral-300 hover:text-white" />
                </Link>
                <Link
                  href="#"
                  className="p-2 rounded-full border border-neutral-600 hover:border-neutral-400 transition-colors"
                >
                  <IconBrandX className="h-5 w-5 text-neutral-300 hover:text-white" />
                </Link>
              </div>
            </motion.div>

            {/* Right Column - Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center md:justify-end"
            >
              <div className="relative w-80 h-80">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-20 animate-pulse" />

                {/* Profile Image */}
                <div className="relative z-10">
                  <Image
                    src="/1.jpeg"
                    alt="Profile"
                    width={320}
                    height={320}
                    className="rounded-full ring-2 ring-primary/20 object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}

