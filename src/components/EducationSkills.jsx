import { SKILLS_LEFT, SKILLS_RIGHT } from "../data/portfolioData";

function SkillIcon({ type }) {
  switch (type) {
    case "react":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#162838] text-[#61DAFB] ring-1 ring-[#61DAFB]/30">
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8">
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="9.5" ry="4" />
            <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
          </svg>
        </span>
      );
    case "next":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black text-xs font-extrabold">
          N
        </span>
      );
    case "tailwind":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#112938] text-[#38BDF8] ring-1 ring-[#38BDF8]/30">
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.16 9.48 12 7 12z" />
          </svg>
        </span>
      );
    case "node":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#152d1c] text-[#68A063] text-[10px] font-extrabold ring-1 ring-[#68A063]/30">
          PHP
        </span>
      );
    case "php":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#242954] text-[#8892BF] text-[10px] font-extrabold italic ring-1 ring-[#8892BF]/30">
          PHP
        </span>
      );
    case "mysql":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#102a38] text-[#38BDF8] text-[10px] font-bold ring-1 ring-[#38BDF8]/30">
          SQL
        </span>
      );
    case "laravel":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#331418] text-[#FF2D20] text-xs font-bold ring-1 ring-[#FF2D20]/30">
          L
        </span>
      );
    default:
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#181717] text-xs font-black">
          G
        </span>
      );
  }
}

export default function EducationSkills({ showEducation = true, showSkills = true }) {
  if (!showEducation && !showSkills) return null;

  return (
    <section className="grid grid-cols-1 gap-6 py-4 lg:grid-cols-12">
      {showEducation && (
        <div
          id="education"
          className={`${
            showSkills ? "lg:col-span-5" : "lg:col-span-12"
          } rounded-3xl border border-purple-500/20 bg-linear-to-br from-[#130e27]/90 to-[#0b0a17]/95 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6)]`}
        >
          <div className="flex items-center gap-2.5 mb-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-300 text-base">
              🎓
            </span>
            <h2 className="text-xl font-bold text-white">Education</h2>
          </div>

          <div className="relative space-y-7 pl-2">
            <div className="absolute left-29 top-3 bottom-5 w-[1.5px] bg-linear-to-b from-purple-400 to-purple-700/50" />

            <div className="grid grid-cols-[100px_24px_1fr] items-center gap-2">
              <span className="text-xs font-medium text-slate-300">2026 – Present</span>
              <div className="relative z-10 flex justify-center">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-950/70 text-[10px] font-extrabold text-sky-300">
                  BELTEI
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-snug">
                    BELTEI International University
                  </div>
                  <div className="text-xs text-slate-400">Software Engineering</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[100px_24px_1fr] items-center gap-2">
              <span className="text-xs font-medium text-slate-300">2026 – Present</span>
              <div className="relative z-10 flex justify-center">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-950/50 text-[10px] font-extrabold text-amber-300">
                  M-IT
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-snug">
                    Master IT Cambodia
                  </div>
                  <div className="text-xs text-slate-400">Full-Stack Development</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showSkills && (
        <div
          id="skills"
          className={`${
            showEducation ? "lg:col-span-7" : "lg:col-span-12"
          } rounded-3xl border border-purple-500/20 bg-linear-to-br from-[#130e27]/90 to-[#0b0a17]/95 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6)]`}
        >
          <div className="flex items-center gap-2.5 mb-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-300 text-base">
              📊
            </span>
            <h2 className="text-xl font-bold text-white">My Skills</h2>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {[SKILLS_LEFT, SKILLS_RIGHT].map((column, colIdx) => (
              <div key={colIdx} className="space-y-4">
                {column.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3">
                    <SkillIcon type={skill.badge} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-medium text-slate-200 truncate">{skill.name}</span>
                        <span className="font-semibold text-slate-300 ml-2">{skill.percent}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-linear-to-r from-[#7C3AED] to-[#A855F7] shadow-[0_0_10px_rgba(168,85,247,0.7)]"
                          style={{ width: `${skill.percent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}