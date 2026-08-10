"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Code2, Bot, Wrench, Brain, Languages as LanguagesIcon } from "lucide-react"

export function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      items: ["Python", "C++", "Java", "C", "SQL", "JavaScript", "HTML/CSS"],
      icon: Code2,
    },
    {
      category: "AI / ML",
      items: ["PyTorch", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "MATLAB", "R"],
      icon: Bot,
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Keil", "Cadence Virtuoso"],
      icon: Wrench,
    },
    {
      category: "CS Fundamentals",
      items: ["OOPS", "DBMS", "Computer Networks", "Data Structures & Algorithms"],
      icon: Brain,
    },
    {
      category: "Languages (Human)",
      items: ["English (Fluent)", "Hindi (Fluent)", "Malayalam (Native)"],
      icon: LanguagesIcon,
    },
  ]

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Technical <span className="text-white/60">Skills</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A6] max-w-2xl mx-auto font-light">
            Core competencies, frameworks, and programming tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((skillGroup, index) => {
            const Icon = skillGroup.icon
            return (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className="p-6 border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-white/5 rounded-2xl"
                >
                  <h3 className="text-lg font-semibold tracking-tight text-white mb-4 flex items-center gap-3">
                    <span className="p-2.5 bg-white/10 rounded-xl text-white border border-white/10">
                      <Icon className="w-4 h-4" />
                    </span>
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs rounded-full bg-white/5 text-[#A1A1A6] border border-[#1C1C1E] hover:bg-white/10 hover:text-white transition-colors duration-200 font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
