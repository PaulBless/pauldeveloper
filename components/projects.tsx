import { ExternalLink, Github } from "lucide-react"
import { Card } from "@/components/ui/card"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built with modern technologies for optimal performance and user experience.",
    image: "/ecommerce-dashboard.png",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Prisma"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative task management application with real-time updates, team workspaces, and advanced filtering. Features drag-and-drop interface and comprehensive analytics.",
    image: "/task-management-app-interface.png",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Redux"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "AI Content Generator",
    description:
      "AI-powered content generation tool that helps marketers create engaging copy. Integrates with OpenAI API and features custom templates and tone adjustments.",
    image: "/ai-content-generator.png",
    technologies: ["Next.js", "OpenAI API", "Tailwind CSS", "Supabase"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Real-Time Analytics Dashboard",
    description:
      "Comprehensive analytics dashboard with real-time data visualization, custom reports, and export functionality. Handles millions of data points efficiently.",
    image: "/analytics-dashboard.png",
    technologies: ["React", "D3.js", "Express", "Redis", "PostgreSQL"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Social Media Scheduler",
    description:
      "Multi-platform social media scheduling tool with content calendar, analytics, and team collaboration features. Supports Twitter, LinkedIn, and Instagram.",
    image: "/social-media-scheduler.jpg",
    technologies: ["Next.js", "TypeScript", "OAuth", "MongoDB", "AWS S3"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Developer Portfolio Template",
    description:
      "Open-source portfolio template for developers with dark mode, MDX blog, project showcase, and contact form. Fully customizable and SEO optimized.",
    image: "/developer-portfolio.png",
    technologies: ["Next.js", "MDX", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com",
    demo: "https://example.com",
  },
]

export function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 lg:px-16 py-24">
      <div className="max-w-6xl">
        <h2 className="text-3xl font-bold text-foreground mb-12 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">03.</span>
          Projects
          <span className="h-px flex-1 bg-border ml-4" />
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background rounded-full hover:bg-background/90 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background rounded-full hover:bg-background/90 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs font-mono text-primary bg-primary/10 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
