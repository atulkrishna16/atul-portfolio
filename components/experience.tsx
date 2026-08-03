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
        "Delivered **3 hackathons** and **8+ workshops** for **2,500+ cumulative participants**, managing logistics, sponsorships, and speaker pipelines.",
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
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Professional <span className="text-[#778da9]">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My career history and academic internships in AI research, startup ecosystems, and tech community leadership
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#415a77]/30 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#415a77]/30 md:hidden" />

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
                  <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-background border-4 border-[#778da9] -translate-x-1/2 z-10 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#778da9]" />
                  </div>

                  {/* Spacer or Card Container */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <Card className="p-6 border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 hover:shadow-xl hover:shadow-[#778da9]/5 transition-all duration-300">
                      <div className="flex items-center gap-2 mb-3">
                        <Briefcase className="w-4 h-4 text-[#778da9]" />
                        <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                      </div>
                      
                      <h4 className="text-base font-semibold text-[#778da9] mb-4">{exp.company}</h4>
                      
                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <ul className="space-y-2.5 text-sm text-muted-foreground">
                        {exp.bullets.map((bullet, bIdx) => {
                          // Handle bold text in markdown-like format inside bullets
                          const parts = bullet.split(/\*\*(.*?)\*\*/)
                          return (
                            <li key={bIdx} className="leading-relaxed flex items-start gap-2.5">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#778da9] flex-shrink-0" />
                              <span className="flex-1">
                                {parts.map((part, pIdx) =>
                                  pIdx % 2 === 1 ? (
                                    <strong key={pIdx} className="text-foreground font-semibold">{part}</strong>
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
