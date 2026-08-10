"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { InteractiveBackground } from "@/components/interactive-background"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden">
      <InteractiveBackground />
      <div className="relative max-w-4xl mx-auto text-center" style={{ zIndex: 10 }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main heading with Apple-style white glow */}
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance"
            >
              <span className="text-white/80">Hi, I'm </span>
              <span className="text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.45)]">Atul Krishna</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl lg:text-2xl text-[#E5E5EA] italic font-serif font-light tracking-wide max-w-3xl mx-auto leading-relaxed opacity-85"
            >
              Stripped to the essentials. Built to scale.
            </motion.p>
          </div>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base sm:text-lg text-[#A1A1A6] max-w-2xl mx-auto leading-relaxed font-light"
          >
            Pre-final year Electronics and Computer Science student at VIT Chennai (GPA: 8.65/10) specializing in AI/ML and deep learning. Seeking AI/ML or SDE internships to solve real-world problems at scale.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2"
          >
            <Button
              asChild
              size="lg"
              className="bg-white hover:bg-[#E0E0E0] text-black shadow-xl shadow-white/10 rounded-full px-8 font-medium transition-all duration-300 cursor-pointer"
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
              className="border-[#1C1C1E] text-white hover:bg-white/10 hover:border-white/30 rounded-full px-8 backdrop-blur-sm transition-all duration-300 bg-transparent cursor-pointer"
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
            className="flex justify-center space-x-6 pt-6"
          >
            <a
              href="https://github.com/atulkrishna16"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1A6] hover:text-white transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/atul-krishna-62308428b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1A6] hover:text-white transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:atul.krishna1608@gmail.com"
              className="text-[#A1A1A6] hover:text-white transition-colors duration-200"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
