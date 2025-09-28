import { ExternalLink } from "lucide-react"

const experiences = [
  {
    period: "2024 ",
    title: "Frontend developer intern",
    company: "CodeAlpha",
    description:
      "Built responsive websites and web applications for various clients. Gained experience in multiple technologies and frameworks while working on diverse projects ranging from e-commerce sites to corporate websites.",
    technologies: ["HTML", "CSS", "JavaScript", "WordPress", "PHP" , "ReactJs"],
  },
  {
    period: "2023 — Present",
    title: "Full stack  Developer",
    company: "Freelancing ",
    description:
      "Worked as a freelance Front-End Developer, building responsive and visually appealing websites using React.js and modern web technologies. Collaborated with clients to translate their ideas into interactive, user-friendly interfaces optimized for performance and accessibility",
    technologies: ["React", "Next.js", "Tailwind CSS", "Node.js"],
  },
  
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-12">Experience</h2>
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="group">
              <div className="grid lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                  <p className="text-sm text-muted-foreground font-medium tracking-wide">{exp.period}</p>
                </div>
                <div className="lg:col-span-3 space-y-4">
                  <div className="flex items-start gap-2">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {exp.title} · {exp.company}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors mt-1" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
