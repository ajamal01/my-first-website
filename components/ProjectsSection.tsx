"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ExternalLink, Palette, MenuSquare, Newspaper } from "lucide-react"

import { Button } from "@/components/ui/button"
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid"

const projects = [
  {
    title: "Nike poster",
    description:
      "A motivational poster by Nike promoting innovation, determination, and greatness, featuring a stylish sneaker and the bold message \"Just Do It.\"",
    image: "/1.png",
    link: "https://canva.link/kqeyiid18c5yakr",
    icon: <Palette className="h-4 w-4 text-primary" />,
  },
  {
    title: "Restaurant Menu",
    description:
      "A vibrant menu from Aslam's Restaurant featuring a variety of fast foods, refreshing drinks, and desserts with clearly listed prices.",
    image: "/4.png",
    link: "https://canva.link/ru4clq4kcwthnpk",
    icon: <MenuSquare className="h-4 w-4 text-primary" />,
  },
  {
    title: "Nike Magazine",
    description:
      "A magazine feature on Nike showcasing the fusion of classic design and modern technology in an updated Nike Air Max silhouette.",
    image: "/2.png",
    link: "https://canva.link/i14zfnbbv2ym3yb",
    icon: <Newspaper className="h-4 w-4 text-primary" />,
  },
]

export default function ProjectsSection() {
  return (
    <motion.section
      id="projects"
      className="relative z-10 py-24 px-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-bold">My Projects</h2>
          <p className="text-muted-foreground text-sm md:text-base">
            A few design and creative works I built recently.
          </p>
        </div>

        <BentoGrid className="max-w-none mx-0">
          {projects.map((project, index) => (
            <BentoGridItem
              key={project.title}
              className={index === 2 ? "md:col-span-2" : ""}
              title={project.title}
              description={
                <div className="space-y-4">
                  <p>{project.description}</p>
                  <Button asChild variant="outline" size="sm">
                    <a href={project.link} target="_blank" rel="noreferrer">
                      View Project <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              }
              icon={project.icon}
              header={
                <div className="relative w-full h-44 overflow-hidden rounded-lg">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover/bento:scale-105"
                  />
                </div>
              }
            />
          ))}
        </BentoGrid>
      </div>
    </motion.section>
  )
}
