export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">About Me</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I’m a passionate Full Stack Developer and an MCA student, driven by a deep interest in building modern, responsive, and user-friendly web applications. 
                I love transforming creative ideas into functional, clean, and visually appealing digital experiences.
              </p>
              
              <p>
                My focus is on writing efficient, maintainable code and crafting products that are not only beautiful but also optimized for performance and usability. 
                I continuously explore new technologies and best practices to enhance my skills and stay updated with the latest trends in web development.

                Currently, I’m looking for opportunities to contribute to impactful projects, collaborate with talented teams, 
                  and grow as a developer while creating digital solutions that make a difference.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground">Technologies I work with</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Node.js",
                "Python",
                
                "MongoDB",
                "Tailwind CSS",
                "Figma",
                "Git",
                "AWS",
              ].map((tech) => (
                <div key={tech} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
