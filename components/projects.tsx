import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Award } from "lucide-react"

export function Projects() {
  const projects = [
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
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Featured <span className="text-[#778da9]">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of systems and AI models built to solve real-world problems
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group flex flex-col justify-between border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#778da9]/10 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="flex-grow flex flex-col justify-between">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground group-hover:text-[#778da9] transition-colors duration-200">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed text-sm">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4 pt-0">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-[#778da9]/10 text-[#778da9] border-[#415a77]/20 hover:bg-[#778da9]/20 transition-colors duration-200 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 bg-[#778da9] hover:bg-[#415a77] text-white hover:text-white shadow-lg shadow-[#778da9]/25 hover:shadow-[#778da9]/40 transition-all duration-300 cursor-pointer"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Details
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1 border-[#778da9]/50 text-[#778da9] hover:bg-[#778da9]/10 hover:border-[#778da9] transition-all duration-300 bg-transparent cursor-pointer"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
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
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Professional <span className="text-[#778da9]">Certifications</span>
            </h3>
            <p className="text-md text-muted-foreground max-w-2xl mx-auto">
              Industry credentials and expert certifications
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            <Card className="flex items-center gap-4 p-6 border-[#415a77]/20 bg-card/50 backdrop-blur-sm hover:border-[#778da9]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#778da9]/5">
              <div className="w-12 h-12 bg-[#778da9]/10 rounded-lg flex items-center justify-center border border-[#415a77]/20 text-[#778da9] flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex-grow">
                <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center">
                  <h4 className="text-lg font-bold text-foreground">OCI Generative AI Professional</h4>
                  <span className="text-xs font-mono px-2 py-1 rounded bg-[#778da9]/10 text-[#778da9] border border-[#415a77]/20 mt-1 sm:mt-0">
                    Aug 2025
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Oracle Cloud Infrastructure</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
