import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { LoadingScreen } from "@/components/loading-screen"
import Balatro from "@/components/Balatro"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Full-Website Fixed Balatro Shader Background */}
      <div className="fixed inset-0 pointer-events-auto z-0 opacity-40">
        <Balatro
          isRotate={false}
          mouseInteraction={false}
          clickInteraction={true}
          spinSpeed={2.0}
          pixelFilter={700}
          color1="#778da9"
          color2="#1b263b"
          color3="#0d1b2a"
        />
      </div>

      <LoadingScreen />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
