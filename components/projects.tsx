export function Projects() {
  const projects = [
    {
      title: "Volatility Index Analysis",
      description:
        "Developed a machine learning model to predict market volatility with 87% accuracy. Analyzed 10 years of historical data across multiple asset classes.",
      tags: ["Python", "TensorFlow", "Time Series"],
      year: "2024",
    },
    {
      title: "Portfolio Optimization Engine",
      description:
        "Built a constraint-based optimization system for mean-variance portfolio construction. Reduced risk by 23% while maintaining target returns.",
      tags: ["R", "Optimization", "Risk Analysis"],
      year: "2024",
    },
    {
      title: "Real-Time Market Dashboard",
      description:
        "Created an interactive dashboard tracking 500+ financial instruments with real-time streaming data and advanced charting capabilities.",
      tags: ["React", "D3.js", "WebSocket"],
      year: "2023",
    },
  ]

  return (
    <section id="projects" className="py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <h2 className="mb-16">Selected Work</h2>

        <div className="space-y-12">
          {projects.map((project, idx) => (
            <article key={idx} className="pb-12 border-b border-border/50 last:border-b-0">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl mb-2">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                <span className="text-sm text-accent font-semibold whitespace-nowrap">{project.year}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-xs px-3 py-1 bg-secondary text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
