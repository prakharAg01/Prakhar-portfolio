import { SKILLS_DATA } from '../constants/Constants';

export default function Skills() {
  return (
    <section id="skills" className="px-6 md:px-12 lg:px-24 py-24 relative overflow-hidden bg-primary/5">
      <div className="relative z-10 mx-auto max-w-6xl w-full">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 animate-fade-up">
          <h1 className="font-display text-4xl md:text-5xl font-black text-heading">
            Technical Skills
          </h1>
          <div className="h-px bg-body/20 flex-grow ml-4" />
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS_DATA.map((cat, catIndex) => (
            <div
              key={cat.category}
              className="animate-fade-up group rounded-2xl bg-card border border-body/10 hover:border-accent/40 shadow-sm transition-all duration-300 hover:-translate-y-1 p-6"
              style={{ animationDelay: `${100 + catIndex * 80}ms` }}
            >
              {/* Category Title */}
              <h2 className="text-lg font-bold text-heading group-hover:text-accent transition-colors mb-5">
                {cat.category}
              </h2>

              {/* Skill Chips */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, index) => (
                  <span
                    key={skill.name}
                    className="px-3.5 py-1.5 text-sm font-medium rounded-lg bg-body/5 text-body/80 border border-body/10 hover:border-accent/50 hover:text-accent hover:bg-accent/5 transition-all duration-200 cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}