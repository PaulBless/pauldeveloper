import { Mail, MapPin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="min-h-screen px-6 lg:px-16 py-24">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4 flex items-center justify-center gap-4">
          <span className="text-primary font-mono text-xl">05.</span>
          Get In Touch
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          I'm currently open to new opportunities and interesting projects. Whether you have a question or just want to
          say hi, I'll try my best to get back to you!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="mailto:your.email@example.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="w-5 h-5" />
            your.email@example.com
          </a>
          <span className="hidden sm:block text-muted-foreground">•</span>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-5 h-5" />
            Your Location
          </div>
        </div>

        <a
          href="mailto:your.email@example.com"
          className="inline-block px-8 py-4 border-2 border-primary text-primary hover:bg-primary/10 transition-colors rounded font-mono text-sm"
        >
          Say Hello
        </a>

        <footer className="mt-24 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">Built with Next.js & Tailwind CSS</p>
          <p className="text-xs text-muted-foreground mt-2">© 2025 Your Name. All rights reserved.</p>
        </footer>
      </div>
    </section>
  )
}
