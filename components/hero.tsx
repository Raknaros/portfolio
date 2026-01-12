export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
      <div className="max-w-4xl text-center space-y-6">
        <div className="space-y-2">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase">Financial Analysis</p>
          <h1 className="text-foreground">
            Data-Driven
            <br />
            Market Insights
          </h1>
        </div>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          I analyze complex financial markets and transform raw data into actionable intelligence. Specializing in
          quantitative analysis, portfolio optimization, and predictive modeling.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <a
            href="#contact"
            className="px-8 py-3 bg-accent text-accent-foreground hover:bg-opacity-90 transition-all duration-200 text-sm font-semibold tracking-wide"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="px-8 py-3 border border-accent text-accent hover:bg-accent/5 transition-colors text-sm font-semibold tracking-wide"
          >
            View Work
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 left-6 w-16 h-32 border-l border-t border-accent/20"></div>
    </section>
  )
}
