export function About() {
  return (
    <section id="about" className="min-h-screen px-6 lg:px-16 py-24">
      <div className="max-w-4xl">
        <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-4">
          <span className="text-primary font-mono text-xl">01.</span>
          About Me
          <span className="h-px flex-1 bg-border ml-4" />
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful
            design with robust engineering. My favorite work lies at the intersection of design and development,
            creating experiences that not only look great but are meticulously built for performance and usability.
          </p>

          <p>
            With over 4 years of professional experience, I've had the opportunity to develop software across a variety
            of settings — from advertising agencies and large corporations to start-ups and small digital product
            studios.
          </p>

          <p>
            I specialize in building full-stack applications using modern technologies, with a strong focus on creating
            intuitive user experiences and scalable backend architectures. I'm constantly learning and staying
            up-to-date with the latest web technologies and best practices.
          </p>

          <p>Here are a few technologies I've been working with recently:</p>

          <ul className="grid grid-cols-2 gap-2 mt-4 font-mono text-sm">
            <li className="flex items-center gap-2">
              <span className="text-primary">▹</span> React & Next.js
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">▹</span> TypeScript
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">▹</span> Node.js & Express
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">▹</span> PostgreSQL & MongoDB
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">▹</span> Tailwind CSS
            </li>
            <li className="flex items-center gap-2">
              <span className="text-primary">▹</span> AWS & Docker
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
