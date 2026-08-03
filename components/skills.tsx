"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"

export function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      items: ["Python", "C++", "Java", "C", "SQL", "JavaScript", "HTML/CSS"],
      icon: "💻",
    },
    {
      category: "AI / ML",
      items: ["PyTorch", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "MATLAB", "R"],
      icon: "🤖",
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Keil", "Cadence Virtuoso"],
      icon: "🛠️",
    },
    {
      category: "CS Fundamentals",
      items: ["OOPS", "DBMS", "Computer Networks", "Data Structures & Algorithms"],
      icon: "🧠",
    },
    {
      category: "Languages (Human)",
      items: ["English (Fluent)", "Hindi (Fluent)", "Malayalam (Native)"],
      icon: "🗣️",
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Technical <span className="text-[#778da9]">Skills</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                className="p-6 border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#778da9]/10"
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="p-2 bg-primary/10 rounded-lg text-primary">{skillGroup.icon}</span>
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm rounded-full bg-[#778da9]/10 text-[#778da9] border border-[#415a77]/20 hover:bg-[#778da9]/20 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
