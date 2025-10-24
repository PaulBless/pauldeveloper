export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-16">
      <div className="max-w-4xl">
        <p className="text-primary font-mono text-sm mb-6">Hi, my name is</p>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 text-balance">Your Name.</h1>

        <h2 className="text-4xl md:text-6xl font-bold text-muted-foreground mb-8 text-balance">
          I build things for the web.
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-12">
          I'm a software engineer specializing in building exceptional digital experiences. With over 4 years of
          experience in full-stack development, I focus on creating accessible, pixel-perfect applications that blend
          thoughtful design with robust engineering.
        </p>

        <a
          href="#projects"
          className="inline-block px-8 py-4 border-2 border-primary text-primary hover:bg-primary/10 transition-colors rounded font-mono text-sm"
        >
          Check out my work!
        </a>
      </div>
    </section>
  )
}
