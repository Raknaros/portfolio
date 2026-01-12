export function Skills() {
  const skillGroups = [
    {
      category: "Analysis & Modeling",
      skills: ["Quantitative Analysis", "Portfolio Theory", "Risk Modeling", "Regression Analysis"],
    },
    {
      category: "Tools & Technologies",
      skills: ["Python", "R", "SQL", "Excel VBA"],
    },
    {
      category: "Platforms & Data",
      skills: ["Bloomberg Terminal", "FactSet", "Reuters Eikon", "Alternative Data"],
    },
    {
      category: "Specializations",
      skills: ["Machine Learning", "Time Series", "Backtesting", "Performance Attribution"],
    },
  ]

  return (
    <section id="skills" className="py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <h2 className="mb-16">Expertise</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {skillGroups.map((group, idx) => (
            <div key={idx}>
              <h3 className="text-lg font-semibold mb-4 text-accent">{group.category}</h3>
              <ul className="space-y-2">
                {group.skills.map((skill, i) => (
                  <li key={i} className="text-muted-foreground flex items-start">
                    <span className="text-accent mr-3 mt-1">→</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
