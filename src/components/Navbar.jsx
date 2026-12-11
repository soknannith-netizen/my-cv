import { useRef } from "react";
import { NAV_ITEMS } from "../data/portfolioData";

export default function Navbar({
  activeNav,
  setActiveNav,
  onOpenCV,
  onUploadProfile,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadProfile(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-[#070612]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6">
        <a
          href="#home"
          onClick={() => setActiveNav("Home")}
          className="flex items-center gap-2.5 shrink-0"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 to-indigo-700 shadow-[0_0_20px_rgba(139,92,246,0.65)]">
            <span className="text-lg font-extrabold tracking-tight text-white">$</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold text-white">Soknan</div>
            <div className="text-[11px] font-medium text-purple-300/80">Developer</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveNav(item.label);
                }}
                className={`relative py-1.5 font-medium transition ${
                  isActive ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-3.75 h-[2.5px] rounded-full bg-linear-to-r from-purple-400 via-violet-500 to-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.95)]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-white/5 px-3 py-2 text-xs font-medium text-purple-200 transition hover:bg-purple-600/25"
          >
            <span>📷</span>
            <span className="hidden sm:inline">រូប Profile</span>
          </button>

          <button
            type="button"
            onClick={onOpenCV}
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#6D28D9] via-[#7C3AED] to-[#6D28D9] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_22px_rgba(124,58,237,0.55)] transition hover:brightness-110 active:scale-[0.98]"
          >
            <span>⬇</span>
            <span>Download CV</span>
          </button>
        </div>
      </div>
    </header>
  );
}