export default function HeroSection({
  profileImage,
  onSelectNav,
  onOpenContact,
}) {
  return (
    <section
      id="home"
      className="grid grid-cols-1 items-center gap-10 pt-8 pb-12 lg:grid-cols-12"
    >
      <div className="lg:col-span-7 space-y-5">
        <p className="text-xl sm:text-2xl font-semibold text-slate-100 flex items-center gap-2">
          <span>Hello, I&apos;m</span>
          <span role="img" aria-label="wave">
            👋
          </span>
        </p>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.08]">
          <span className="text-white">Nit </span>
          <span className="bg-linear-to-r from-[#A855F7] via-[#9333EA] to-[#7E22CE] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(147,51,234,0.45)]">
            Soknan
          </span>
        </h1>

        <div className="flex items-center gap-2.5 text-lg sm:text-xl font-bold text-slate-100">
          <span className="font-mono text-base font-extrabold text-cyan-400">&lt;/&gt;</span>
          <span>Full-Stack Developer</span>
        </div>

        <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed text-slate-300">
          I&apos;m a <strong className="font-semibold text-white">2nd year</strong> student at{" "}
          <strong className="font-semibold text-white">BELTEI International University</strong>,
          studying <strong className="font-semibold text-white">Software Engineering</strong>, and
          currently learning{" "}
          <strong className="font-semibold text-white">Full-Stack Development</strong> at{" "}
          <strong className="font-semibold text-white">Master IT Cambodia</strong>.
        </p>

        <div className="flex flex-wrap items-center gap-3.5 pt-1">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onSelectNav("Projects");
            }}
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.6)] transition hover:brightness-110"
          >
            <span>View My Projects</span>
            <span>→</span>
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-sm transition hover:border-purple-400/50 hover:bg-white/8"
          >
            <span>✉</span>
            <span>Contact Me</span>
          </button>
        </div>

        <div className="grid grid-cols-3 pt-4 max-w-md divide-x divide-white/10">
          <div className="pr-4">
            <div className="flex items-center gap-1.5 text-lg sm:text-xl font-extrabold text-white">
              <span className="text-purple-400 text-sm">🎓</span>
              <span>2+</span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Years Study</div>
          </div>

          <div className="px-4">
            <div className="flex items-center gap-1.5 text-lg sm:text-xl font-extrabold text-white">
              <span className="text-amber-400 text-sm">📁</span>
              <span>3+</span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Projects</div>
          </div>

          <div className="pl-4">
            <div className="flex items-center gap-1.5 text-lg sm:text-xl font-extrabold text-white">
              <span className="text-purple-400 text-sm">★</span>
              <span>8+</span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Skills</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 relative flex items-center justify-center">
        <span className="pointer-events-none absolute top-4 right-8 h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_10px_#d8b4fe]" />
        <span className="pointer-events-none absolute top-28 right-4 text-purple-300/80 text-xs">✦</span>
        <span className="pointer-events-none absolute bottom-16 left-4 h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />

        <div className="pointer-events-none absolute -top-2 right-0 sm:right-2 z-20 -rotate-6 text-right select-none">
          <p className="font-serif italic text-xl sm:text-2xl font-bold text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] leading-tight">
            Code Today,
            <br />
            Build Tomorrow
          </p>
          <svg
            viewBox="0 0 150 20"
            className="ml-auto mt-1 h-4 w-28 stroke-purple-400 fill-none"
            strokeWidth="2.5"
          >
            <path d="M5 14 Q 75 4, 145 10" strokeLinecap="round" />
          </svg>
        </div>

        <div className="relative flex h-72 w-72 sm:h-80 sm:w-80 items-center justify-center rounded-full bg-linear-to-b from-purple-500/40 via-violet-700/30 to-indigo-950/60 p-1.5 shadow-[0_0_70px_rgba(124,58,237,0.55)] ring-1 ring-purple-400/40">
          <div className="h-full w-full overflow-hidden rounded-full bg-linear-to-b from-[#2e1065] via-[#1e1b4b] to-[#090916]">
            <img
              src={profileImage}
              alt="Sovann Dara"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="absolute top-12 -left-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#0d1526]/90 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.35)] backdrop-blur-md">
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="1.8">
              <circle cx="12" cy="12" r="2.2" fill="currentColor" />
              <ellipse cx="12" cy="12" rx="9.5" ry="4" />
              <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
            </svg>
          </div>

          <div className="absolute bottom-8 left-2 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/30 bg-[#0c1d2e]/90 text-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.35)] backdrop-blur-md">
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
              <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.16 9.48 12 7 12z" />
            </svg>
          </div>

          <div className="absolute bottom-14 right-10 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FACC15] text-base font-black text-slate-950 shadow-[0_0_22px_rgba(250,204,21,0.45)]">
            JS
          </div>

          <div className="absolute bottom-3 -right-2 flex h-11 px-3.5 items-center justify-center rounded-full border border-indigo-300/30 bg-[#4F5B93] text-xs font-extrabold italic tracking-wide text-white shadow-[0_0_22px_rgba(79,91,147,0.55)]">
            php
          </div>
        </div>
      </div>
    </section>
  );
}