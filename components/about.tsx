import { Card } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About <span className="text-[#778da9]">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Driven by curiosity and powered by innovation
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a pre-final year Electronics and Computer Science student at VIT Chennai with a deep interest in AI/ML and deep learning. I love working at the intersection of systems, signals, and neural networks, building models that process acoustic waveforms, biometric signals, and satellite imagery.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Alongside my technical work, I'm passionate about community building. As Vice President of Hack Club VIT Chennai, I scale and guide a technical community of developers, organizing hackathons and workshops to foster building culture.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#778da9] rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Deep Learning</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#778da9] rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Computer Vision</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-[#778da9] rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Community Leader</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 transition-colors duration-300">
                <div className="text-3xl font-bold text-[#778da9] mb-2">8.65</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">B.Tech GPA</div>
              </Card>
              <Card className="p-6 text-center border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 transition-colors duration-300">
                <div className="text-3xl font-bold text-[#778da9] mb-2">2,500+</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Club Participants</div>
              </Card>
              <Card className="p-6 text-center border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 transition-colors duration-300">
                <div className="text-3xl font-bold text-[#778da9] mb-2">Top 5%</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Startup Fellowship</div>
              </Card>
              <Card className="p-6 text-center border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 transition-colors duration-300">
                <div className="text-3xl font-bold text-[#778da9] mb-2">3 Major</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">AI/ML Projects</div>
              </Card>
            </div>
          </div>

          {/* Education Sub-section */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <span className="text-[#778da9]">🎓</span> Education
            </h3>
            <div className="relative border-l-2 border-[#415a77]/40 pl-6 ml-2 space-y-8">
              {/* College */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#778da9] border-4 border-background" />
                <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-1">
                  <h4 className="text-lg font-semibold text-foreground">Vellore Institute of Technology (VIT Chennai)</h4>
                  <span className="text-xs font-mono px-2 py-1 rounded bg-[#778da9]/10 text-[#778da9] border border-[#415a77]/20 mt-1 sm:mt-0">
                    Aug 2023 — May 2027
                  </span>
                </div>
                <p className="text-sm text-[#778da9] mb-2 font-medium">B.Tech in Electronics and Computer Science</p>
                <p className="text-sm text-muted-foreground">
                  Specializing in AI/ML and deep learning. Academic performance: GPA <strong className="text-foreground">8.65 / 10</strong>.
                </p>
              </div>

              {/* School */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#415a77] border-4 border-background" />
                <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-1">
                  <h4 className="text-lg font-semibold text-foreground">Navy Children School, Kochi</h4>
                  <span className="text-xs font-mono px-2 py-1 rounded bg-[#778da9]/10 text-[#778da9] border border-[#415a77]/20 mt-1 sm:mt-0">
                    Graduated Mar 2023
                  </span>
                </div>
                <p className="text-sm text-[#778da9] mb-2 font-medium">Class X & XII (CBSE)</p>
                <p className="text-sm text-muted-foreground">
                  Class XII: <strong className="text-foreground">90%</strong> | Class X: <strong className="text-foreground">97%</strong>. Appointed as Sports Captain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
