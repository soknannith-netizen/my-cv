import { PROJECTS } from "../data/portfolioData";

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="py-5">
      <div className="rounded-3xl border border-purple-500/20 bg-linear-to-br from-[#130e27]/90 to-[#0b0a17]/95 p-6 shadow-[0_12px_45px_rgba(0,0,0,0.65)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="text-lg text-amber-400">📁</span>
            <h2 className="text-xl font-bold text-white">My Projects</h2>
            <span className="text-xs text-slate-400 ml-1">Here are some of my recent projects.</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(PROJECTS[0])}
            className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-600/20 px-4 py-1.5 text-xs font-medium text-purple-200 transition hover:bg-purple-600/35"
          >
            <span>View All Projects</span>
            <span>→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer rounded-2xl border border-white/10 bg-[#0d0b1a]/90 p-3.5 transition hover:border-purple-400/45 hover:bg-[#141029]"
            >
              <div className="flex items-center gap-3.5">
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-white truncate">{project.title}</h3>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400 line-clamp-2">
                    {project.subtitle}
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-purple-400/25 bg-purple-500/15 px-2 py-0.5 text-[10px] font-medium text-purple-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}