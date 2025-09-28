import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "ABARHAIL",
    description:
      "A mobile application developed using React Native, Redux, and Firebase to facilitate the sale of goods, focusing on water delivery services",
    image: "/cart.jpg",
    technologies: ["React Native", "Redux" ,"Firebase"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "S3Parts",
    description:
      "An e-commerce web application built with React.js and a basic Node.js backend for managing car accessories",
    image: "/S3parts.jpg",
    technologies: ["React", "Node.js",  "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Voice Recognization",
    description:
      "A Python-based application that converts spoken words into written text using SpeechRecognition and PyAudio libraries ",
    image: "/VR.jpg",
    technologies: ["React", "Node.js",  "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "NewsTakk",
    description:
      "A responsive web application developed using React.js for delivering the latest news updates",
    image: "/newsTakk.png",
    technologies: ["React", "Chart.js", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Youtube clone",
    description:
      "AA responsive web application developed using React.js for delivering the latest news updates",
    image: "/yt.webp",
    technologies: ["React", "Chart.js", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Task Management App ",
    description:
      "AA responsive web application developed using React.js for delivering the latest news updates",
    image: "/task-management-dashboard.png",
    technologies: ["React", "Chart.js", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
 
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-0">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
