const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
      "Tailwind CSS",
      "Redux",
      "Vue.js",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Python", "Django", "REST APIs", "GraphQL", "Microservices", "WebSockets"],
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Prisma", "Supabase", "Firebase"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Git", "Docker", "AWS", "CI/CD", "Vercel", "Linux", "Jest", "Webpack"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="min-h-screen px-6 lg:px-16 py-24">
      <div className="max-w-4xl">
        <h2 className="text-3xl font-bold text-foreground mb-12 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">04.</span>
          Skills & Technologies
          <span className="h-px flex-1 bg-border ml-4" />
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index}>
              <h3 className="text-xl font-bold text-foreground mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 text-sm font-mono text-foreground bg-card border border-border hover:border-primary transition-colors rounded"
                  >
                    {skill}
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
