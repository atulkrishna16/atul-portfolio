import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { LoadingScreen } from "@/components/loading-screen"
import Plasma from "@/components/Plasma"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-white selection:text-black">
      {/* Full-Website Dynamic White Plasma Shader Background */}
      <div className="fixed inset-0 pointer-events-auto z-0 opacity-40">
        <Plasma 
          color="#FFFFFF"
          speed={0.5}
          direction="forward"
          scale={1.1}
          opacity={0.65}
          mouseInteractive={true}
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
