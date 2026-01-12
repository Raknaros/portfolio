export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-border">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div>
          <h2 className="mb-4">Let's Connect</h2>
          <p className="text-lg text-muted-foreground">
            Open to discussing market trends, data analysis challenges, or investment opportunities.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href="mailto:hello@example.com"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground hover:bg-opacity-90 transition-all text-sm font-semibold tracking-wide"
          >
            Send Email
          </a>

          <div className="flex items-center justify-center gap-8 pt-8">
            <a
              href="https://www.linkedin.com/in/giumarchan/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors text-sm"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Raknaros"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors text-sm"
            >
              GitHub
            </a>
            <a
              href="https://x.com/Giumarchan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors text-sm"
            >
              X
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
