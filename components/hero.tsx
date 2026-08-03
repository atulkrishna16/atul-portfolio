"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { InteractiveBackground } from "@/components/interactive-background"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden">
      {/* Background GIF/Video Layer */}
      <div 
        className="absolute inset-0 pointer-events-none overflow-hidden" 
        style={{ zIndex: 0 }}
      >
        <img
          src="/reblog-bg.gif"
          alt="Background media"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          className="opacity-50 filter brightness-100 contrast-105 select-none"
        />
        <div 
          className="absolute inset-0" 
          style={{ background: "linear-gradient(to bottom, rgba(13, 27, 42, 0.3), rgba(13, 27, 42, 0.65) 60%, rgba(13, 27, 42, 0.95))" }}
        />
      </div>
      <InteractiveBackground />
      <div className="relative max-w-4xl mx-auto text-center" style={{ zIndex: 10 }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main heading with glow effect */}
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold text-balance"
            >
              <span className="text-foreground">Hi, I'm </span>
              <span className="text-[#778da9] drop-shadow-[0_0_20px_rgba(119,141,169,0.5)]">Atul Krishna</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl sm:text-2xl lg:text-3xl text-[#778da9] font-light"
            >
              AI/ML & Deep Learning | Electronics and Computer Engineering Student at VIT Chennai
            </motion.p>
          </div>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Pre-final year Electronics and Computer Science student at VIT Chennai (GPA: 8.65/10) specializing in AI/ML and deep learning. Seeking AI/ML or SDE internships to solve real-world problems at scale.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#778da9] hover:bg-[#415a77] text-[#0d1b2a] hover:text-white shadow-lg shadow-[#778da9]/25 hover:shadow-[#778da9]/40 transition-all duration-300 cursor-pointer"
            >
              <a href="#projects">
                View My Work
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[#778da9]/50 text-[#778da9] hover:bg-[#778da9]/10 hover:border-[#778da9] transition-all duration-300 bg-transparent cursor-pointer"
            >
              <a href="#contact">
                Get In Touch
                <Mail className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex justify-center space-x-6 pt-8"
          >
            <a
              href="https://github.com/atulkrishna16"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-[#778da9] transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com/in/atul-krishna-62308428b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-[#778da9] transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:atul.krishna1608@gmail.com"
              className="text-muted-foreground hover:text-[#778da9] transition-colors duration-200"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
