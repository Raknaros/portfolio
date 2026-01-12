export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-12 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {currentYear} Financial Data Analyst</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-accent transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-accent transition-colors">
            Terms
          </a>
        </div>
      </div>
    </footer>
  )
}
