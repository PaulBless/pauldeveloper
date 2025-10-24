import { ExternalLink } from "lucide-react"

const experiences = [
  {
    period: "2022 — Present",
    title: "Senior Software Engineer",
    company: "Tech Company",
    companyUrl: "https://example.com",
    description:
      "Lead development of customer-facing web applications serving millions of users. Architect and implement scalable solutions using React, Next.js, and Node.js. Mentor junior developers and establish best practices for code quality and testing.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    period: "2020 — 2022",
    title: "Full-Stack Developer",
    company: "Digital Agency",
    companyUrl: "https://example.com",
    description:
      "Built and maintained multiple client projects from concept to deployment. Collaborated with designers and product managers to deliver pixel-perfect, responsive web applications. Implemented RESTful APIs and integrated third-party services.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    period: "2019 — 2020",
    title: "Frontend Developer",
    company: "Startup Inc",
    companyUrl: "https://example.com",
    description:
      "Developed responsive user interfaces for a SaaS platform. Optimized application performance and improved load times by 40%. Worked closely with UX designers to implement intuitive user experiences.",
    technologies: ["React", "Redux", "JavaScript", "SASS", "REST APIs"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="min-h-screen px-6 lg:px-16 py-24">
      <div className="max-w-4xl">
        <h2 className="text-3xl font-bold text-foreground mb-12 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">02.</span>
          Experience
          <span className="h-px flex-1 bg-border ml-4" />
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative pl-8 border-l-2 border-border hover:border-primary transition-colors"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />

              <p className="text-sm text-muted-foreground font-mono mb-2">{exp.period}</p>

              <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>

              <a
                href={exp.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline mb-4"
              >
                {exp.company}
                <ExternalLink className="w-4 h-4" />
              </a>

              <p className="text-muted-foreground leading-relaxed mb-4">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
