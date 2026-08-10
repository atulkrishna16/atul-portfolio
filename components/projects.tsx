import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Award } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Freelance Marketplace Platform",
      description:
        "A modern, full-stack Freelance Marketplace Web Application built with Next.js 15, TypeScript, Tailwind CSS, Neon PostgreSQL, and Prisma ORM. The platform connects clients with skilled freelancers, facilitating job postings, proposal submissions, project tracking, role-based dashboards, and reviews.",
      image: "/freelance_marketplace.png",
      technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Neon PostgreSQL", "Prisma ORM"],
      liveUrl: "https://github.com/atulkrishna16/freelance-marketplace-app",
      githubUrl: "https://github.com/atulkrishna16/freelance-marketplace-app",
    },
    {
      title: "Amazon Product Review NLP Pipeline",
      description:
        "An end-to-end Natural Language Processing (NLP) pipeline built to analyze Amazon product reviews. Features data ingestion, text preprocessing (noise removal, stemming vs. lemmatization, custom stopword removal), POS-tag based feature extraction, spaCy dependency parsing for feature-sentiment pairing, and high-performance sentiment classification using TF-IDF and Logistic Regression.",
      image: "/amazon_nlp_pipeline.png",
      technologies: ["Python", "NLP", "spaCy", "TF-IDF", "Scikit-Learn", "Logistic Regression"],
      liveUrl: "https://github.com/atulkrishna16/Amazon-Product-Reviews",
      githubUrl: "https://github.com/atulkrishna16/Amazon-Product-Reviews",
    },
    {
      title: "Land Cover Classification",
      description:
        "Trained a U-Net convolutional model for pixel-level land-use classification across 7 categories on 803 satellite images from the DeepGlobe dataset. Engineered an end-to-end PyTorch pipeline with checkpoint resuming, spatial augmentation, and batch normalization, improving val accuracy by ~12% over baseline. Optimized data loading with a custom DataLoader to handle 2448x2448px imagery without memory overflow.",
      image: "/land_cover_classification.png",
      technologies: ["PyTorch", "U-Net", "Python", "Computer Vision", "Satellite Imagery"],
      liveUrl: "https://github.com/atulkrishna16/Land-Area-Classification",
      githubUrl: "https://github.com/atulkrishna16/Land-Area-Classification",
    },
    {
      title: "EchoSafe — Real-Time Public Safety Platform",
      description:
        "Architected a real-time distress-detection system streaming live audio/video via WebSockets. Developed a speech- and vision-based distress detection pipeline triggering automated alerts and pushing 10s recordings to a dashboard. Planned deployment on low-cost hardware (e.g., Raspberry Pi-class boards).",
      image: "/echosafe_platform.png",
      technologies: ["WebSockets", "Speech/Audio ML", "Computer Vision", "Raspberry Pi", "Python"],
      liveUrl: "https://github.com/atulkrishna16",
      githubUrl: "https://github.com/atulkrishna16/echoSafe-App",
    },
    {
      title: "Student Mental Health Monitoring System",
      description:
        "Proposed and built a stress and depression risk-detection system integrating SpO2 readings, meal-skipping, and facial analysis. Fused behavioral signals in an ML classifier to flag at-risk students for early intervention.",
      image: "/mental_health_monitoring.png",
      technologies: ["Computer Vision", "ML Classification", "Biometric Sensors", "Python"],
      liveUrl: "https://github.com/atulkrishna16",
      githubUrl: "https://github.com/atulkrishna16/Solvathon",
    },
  ]

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Featured <span className="text-white/60">Projects</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A6] max-w-2xl mx-auto font-light">
            A showcase of production systems and AI models built to solve real-world problems
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group flex flex-col justify-between border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/25 transition-all duration-300 hover:shadow-xl hover:shadow-white/5 rounded-2xl overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0E] via-transparent to-transparent opacity-80" />
              </div>

              <div className="flex-grow flex flex-col justify-between">
                <CardHeader className="space-y-3">
                  <CardTitle className="text-xl font-bold text-white tracking-tight group-hover:text-white transition-colors duration-200">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-[#A1A1A6] leading-relaxed text-sm font-light">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4 pt-0">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-white/5 text-[#A1A1A6] border-[#1C1C1E] hover:bg-white/10 transition-colors duration-200 text-xs font-mono rounded-full px-2.5 py-0.5"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 bg-white hover:bg-[#E0E0E0] text-black font-medium rounded-full shadow-lg shadow-white/10 transition-all duration-300 cursor-pointer"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3.5 h-3.5 mr-2" />
                        Details
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1 border-[#1C1C1E] text-white hover:bg-white/10 hover:border-white/30 rounded-full transition-all duration-300 bg-transparent cursor-pointer"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-3.5 h-3.5 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* Certifications Subsection */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              Professional <span className="text-white/60">Certifications</span>
            </h3>
            <p className="text-sm text-[#A1A1A6] max-w-2xl mx-auto font-light">
              Industry credentials and expert certifications
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            <Card className="flex items-center gap-4 p-6 border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md hover:border-white/25 transition-all duration-300 rounded-2xl">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10 text-white flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex-grow">
                <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center">
                  <h4 className="text-base font-semibold text-white tracking-tight">OCI Generative AI Professional</h4>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 text-[#A1A1A6] border border-[#1C1C1E] mt-1 sm:mt-0">
                    Aug 2025
                  </span>
                </div>
                <p className="text-xs text-[#A1A1A6] font-light mt-1">Oracle Cloud Infrastructure</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
