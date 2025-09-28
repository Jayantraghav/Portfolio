import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground text-balance">Jayant Raghav</h1>
            <p className="text-xl text-primary font-medium">Full Stack Developer</p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I build accessible, pixel-perfect digital experiences for the web.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Mail className="w-4 h-4 mr-2" />
                Get In Touch
              </Button>
              <Button variant="outline" size="lg">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Resume
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:pl-12">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-12 h-px bg-border"></div>
                <span>ABOUT</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-12 h-px bg-border"></div>
                <span>EXPERIENCE</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-12 h-px bg-border"></div>
                <span>PROJECTS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
