"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const mailtoFallback = () => {
      const mailtoUrl = `mailto:atul.krishna1608@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Hi Atul,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`)}`
      window.location.href = mailtoUrl
      toast({
        title: "Opening Email Client...",
        description: "Opening your default email app to send your message directly to Atul.",
      })
    }

    try {
      const backendUrl = process.env.NEXT_PUBLIC_API_URL
      if (!backendUrl) {
        mailtoFallback()
        return
      }

      const response = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        toast({
          title: "Message sent successfully!",
          description: data.message || "Thank you for reaching out. I'll get back to you soon.",
        })

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
      } else {
        const errorMsg = data.errors ? data.errors.join(", ") : (data.message || "Failed to send message.")
        toast({
          variant: "destructive",
          title: "Submission failed",
          description: errorMsg,
        })
      }
    } catch (err) {
      mailtoFallback()
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "atul.krishna1608@gmail.com",
      href: "mailto:atul.krishna1608@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 98477 10411",
      href: "tel:+919847710411",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India",
      href: "#",
    },
  ]

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Get In <span className="text-white/60">Touch</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1A6] max-w-2xl mx-auto font-light">
            Ready to bring your ideas to life? Let's discuss your next project and create something extraordinary together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight mb-4">Let's Connect</h3>
              <p className="text-[#A1A1A6] leading-relaxed mb-8 font-light">
                I'm always excited to work on new projects and collaborate with innovative teams. Whether you have a
                specific inquiry or just want to explore possibilities, feel free to reach out.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10 text-white">
                      <info.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1A6] uppercase tracking-wider font-mono">{info.label}</p>
                    <a
                      href={info.href}
                      className="text-white hover:text-white/80 transition-colors duration-200 font-medium text-base"
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Availability Status */}
            <Card className="border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-white flex items-center">
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full mr-3 animate-pulse"></div>
                  Available for Projects
                </CardTitle>
                <CardDescription className="text-xs text-[#A1A1A6] font-light">
                  Currently accepting new freelance projects and full-time opportunities. Expected response time: 24-48 hours.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="border-[#1C1C1E] bg-[#0D0D0E]/60 backdrop-blur-md rounded-2xl shadow-xl shadow-black/40">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white tracking-tight">Send a Message</CardTitle>
              <CardDescription className="text-xs text-[#A1A1A6] font-light">Fill out the form below and I'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs uppercase tracking-wider font-mono text-[#A1A1A6]">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="border-[#1C1C1E] bg-[#161618] text-white focus:border-white/40 focus:ring-white/10 rounded-xl"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs uppercase tracking-wider font-mono text-[#A1A1A6]">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="border-[#1C1C1E] bg-[#161618] text-white focus:border-white/40 focus:ring-white/10 rounded-xl"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-xs uppercase tracking-wider font-mono text-[#A1A1A6]">
                    Subject *
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="border-[#1C1C1E] bg-[#161618] text-white focus:border-white/40 focus:ring-white/10 rounded-xl"
                    placeholder="What's this about?"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs uppercase tracking-wider font-mono text-[#A1A1A6]">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="border-[#1C1C1E] bg-[#161618] text-white focus:border-white/40 focus:ring-white/10 resize-none rounded-xl"
                    placeholder="Tell me about your project, ideas, or just say hello..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white hover:bg-[#E0E0E0] text-black rounded-full font-medium shadow-lg shadow-white/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
