import { Card } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About <span className="text-purple-400">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Driven by curiosity and powered by innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Innovation Engineer & Full-Stack Developer</h3>
              <p className="text-muted-foreground leading-relaxed">
                With a passion for cutting-edge technology and user-centric design, I specialize in creating robust web
                applications that solve real-world problems. My journey spans from frontend interfaces to backend
                architectures, always with an eye for innovation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I thrive on challenges that push the boundaries of what's possible, whether it's implementing complex
                algorithms, optimizing performance, or crafting intuitive user experiences.
              </p>
            </div>

            {/* Key Points */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-foreground">5+ years of development experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-foreground">Full-stack expertise across modern technologies</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-foreground">Focus on scalable, maintainable solutions</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 text-center border-purple-500/20 bg-card/50 backdrop-blur-sm">
              <div className="text-3xl font-bold text-purple-400 mb-2">10+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </Card>
            <Card className="p-6 text-center border-purple-500/20 bg-card/50 backdrop-blur-sm">
              <div className="text-3xl font-bold text-purple-400 mb-2">2+</div>
              <div className="text-sm text-muted-foreground">Years Experience in Oraganizing Hackathons</div>
            </Card>
            <Card className="p-6 text-center border-purple-500/20 bg-card/50 backdrop-blur-sm">
              <div className="text-3xl font-bold text-purple-400 mb-2">10+</div>
              <div className="text-sm text-muted-foreground">Technologies</div>
            </Card>
            <Card className="p-6 text-center border-purple-500/20 bg-card/50 backdrop-blur-sm">
              <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
