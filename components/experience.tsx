"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Briefcase, Calendar, MapPin } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      role: "Vice President",
      company: "Hack Club VIT Chennai",
      location: "Chennai, India",
      period: "Jan 2025 — Present",
      bullets: [
        "Scaled club membership by **40%** in 6 months (35 to 50+ students) through structured onboarding and outreach campaigns.",
        "Delivered **5+ hackathons** and **8+ workshops** for **2,500+ cumulative participants**, managing logistics, sponsorships, and speaker pipelines.",
        "Mentored **20+ junior members** on open-source contributions and internship prep, several of whom secured technical roles."
      ]
    },
    {
      role: "Research Intern",
      company: "Naval Physical and Oceanographic Laboratory (NPOL), DRDO",
      location: "Kochi, India",
      period: "May 2026 — Jun 2026",
      bullets: [
        "Simulated SONAR target-classification data by generating synthetic acoustic signals at varying **SNR (dB)** levels to emulate real-world target distances.",
        "Converted acoustic signals into **Power Spectral Density (PSD) images**, reframing the task as 2D image classification instead of 1D signal analysis.",
        "Trained a **Vision Transformer (ViT)** in PyTorch to classify underwater objects from PSD images across multiple categories."
      ]
    },
    {
      role: "Early Team Member — Fellowship Cohort",
      company: "CraftHQ",
      location: "Chennai, India",
      period: "Jun 2025 — Dec 2025",
      bullets: [
        "Selected in the **top 5%** (50 of 1,000+ applicants) for a competitive startup acceleration fellowship with VC access and expert mentorship.",
        "Advised **10+ early-stage founders** on pitch decks, go-to-market strategy, and investor narratives, contributing to cohort funding outcomes."
      ]
    }
  ]

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Professional <span className="text-white/60">Experience</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A6] max-w-2xl mx-auto font-light">
            Career history and research internships in AI research, startup ecosystems, and tech community leadership
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-[#1C1C1E] -translate-x-1/2 hidden md:block" />
          <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-[#1C1C1E] md:hidden" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? "md:flex-row-reverse" : ""
                  } items-start md:items-center`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-black border-2 border-white -translate-x-1/2 z-10 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-white" />
                  </div>

                  {/* Card Container */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <Card className="p-6 border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/20 transition-all duration-300 rounded-2xl shadow-xl shadow-black/40">
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="w-4 h-4 text-white/80" />
                        <h3 className="text-lg font-semibold text-white tracking-tight">{exp.role}</h3>
                      </div>
                      
                      <h4 className="text-sm font-medium text-[#A1A1A6] mb-4">{exp.company}</h4>
                      
                      <div className="flex flex-wrap gap-4 text-xs font-mono text-[#A1A1A6] mb-4">
                        <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-full border border-[#1C1C1E]">
                          <Calendar className="w-3 h-3 text-white/70" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-full border border-[#1C1C1E]">
                          <MapPin className="w-3 h-3 text-white/70" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <ul className="space-y-2.5 text-sm text-[#A1A1A6] font-light">
                        {exp.bullets.map((bullet, bIdx) => {
                          const parts = bullet.split(/\*\*(.*?)\*\*/)
                          return (
                            <li key={bIdx} className="leading-relaxed flex items-start gap-2.5">
                              <span className="mt-2 w-1 h-1 rounded-full bg-white/60 flex-shrink-0" />
                              <span className="flex-1">
                                {parts.map((part, pIdx) =>
                                  pIdx % 2 === 1 ? (
                                    <strong key={pIdx} className="text-white font-medium">{part}</strong>
                                  ) : (
                                    part
                                  )
                                )}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    </Card>
                  </div>

                  {/* Empty balance block for grid spacing on desktop */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
