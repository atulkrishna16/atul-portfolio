import { Card } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            About <span className="text-white/60">Me</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A6] max-w-2xl mx-auto font-light">
            Driven by curiosity and powered by engineering precision
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-[#A1A1A6] leading-relaxed font-light">
                I'm a pre-final year Electronics and Computer Science student at VIT Chennai with a deep interest in AI/ML and deep learning. I love working at the intersection of systems, signals, and neural networks, building models that process acoustic waveforms, biometric signals, and satellite imagery.
              </p>
              <p className="text-base sm:text-lg text-[#A1A1A6] leading-relaxed font-light">
                Alongside my technical work, I'm passionate about community building. As Vice President of Hack Club VIT Chennai, I scale and guide a technical community of developers, organizing hackathons and workshops to foster building culture.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span className="text-xs text-[#A1A1A6] uppercase tracking-wider font-mono">Deep Learning</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span className="text-xs text-[#A1A1A6] uppercase tracking-wider font-mono">Computer Vision</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span className="text-xs text-[#A1A1A6] uppercase tracking-wider font-mono">Community Leader</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/20 transition-all duration-300 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-1">8.65</div>
                <div className="text-xs uppercase tracking-widest text-[#A1A1A6] font-mono">B.Tech GPA</div>
              </Card>
              <Card className="p-6 text-center border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/20 transition-all duration-300 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-1">2,500+</div>
                <div className="text-xs uppercase tracking-widest text-[#A1A1A6] font-mono">Club Participants</div>
              </Card>
              <Card className="p-6 text-center border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/20 transition-all duration-300 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-1">Top 5%</div>
                <div className="text-xs uppercase tracking-widest text-[#A1A1A6] font-mono">Startup Fellowship</div>
              </Card>
              <Card className="p-6 text-center border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/20 transition-all duration-300 rounded-2xl">
                <div className="text-3xl font-bold text-white mb-1">5 Major</div>
                <div className="text-xs uppercase tracking-widest text-[#A1A1A6] font-mono">Projects</div>
              </Card>
            </div>
          </div>

          {/* Education Sub-section */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-white/80" /> Education
            </h3>
            <div className="relative border-l border-[#1C1C1E] pl-6 ml-2 space-y-8">
              {/* College */}
              <div className="relative">
                <div className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-black" />
                <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-1">
                  <h4 className="text-base font-semibold text-white">Vellore Institute of Technology (VIT Chennai)</h4>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-[#A1A1A6] border border-[#1C1C1E] mt-1 sm:mt-0">
                    Aug 2023 — May 2027
                  </span>
                </div>
                <p className="text-sm text-white/80 mb-2 font-normal">B.Tech in Electronics and Computer Science</p>
                <p className="text-sm text-[#A1A1A6] font-light">
                  Specializing in AI/ML and deep learning. Academic performance: GPA <strong className="text-white">8.65 / 10</strong>.
                </p>
              </div>

              {/* School */}
              <div className="relative">
                <div className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-[#3A3A3C] border-2 border-black" />
                <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-1">
                  <h4 className="text-base font-semibold text-white">Navy Children School, Kochi</h4>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-[#A1A1A6] border border-[#1C1C1E] mt-1 sm:mt-0">
                    Graduated Mar 2023
                  </span>
                </div>
                <p className="text-sm text-white/80 mb-2 font-normal">Class X & XII (CBSE)</p>
                <p className="text-sm text-[#A1A1A6] font-light">
                  Class XII: <strong className="text-white">90%</strong> | Class X: <strong className="text-white">97%</strong>. Appointed as Sports Captain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
