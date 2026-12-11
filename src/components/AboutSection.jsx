import { PERSONAL_INFO } from "../data/portfolioData";

export default function AboutSection({ profileImage, onSelectNav }) {
  return (
    <section id="about" className="py-5">
      <div className="relative rounded-3xl border border-purple-500/20 bg-linear-to-br from-[#140e29]/90 via-[#0e0c1d]/95 to-[#0b0a17]/95 p-5 sm:p-7 shadow-[0_12px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="pointer-events-none hidden sm:grid grid-cols-5 gap-2 absolute top-5 right-6 opacity-35">
          {Array.from({ length: 15 }).map((_, idx) => (
            <span key={idx} className="h-1 w-1 rounded-full bg-purple-400" />
          ))}
        </div>

        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
          <div className="lg:col-span-3 flex justify-center">
            <div className="relative h-56 w-48 overflow-hidden rounded-2xl border border-purple-400/25 bg-linear-to-b from-purple-600/30 to-slate-900 shadow-lg">
              <img
                src={profileImage}
                alt="Sovann Dara Profile"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute bottom-2.5 inset-x-2.5 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span className="truncate">Software Engineering Student</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl font-bold text-white">About Me</h2>
            <p className="text-sm leading-[1.9] text-slate-300">
              ខ្ញុំជានិស្សិតឆ្នាំទី2 នៅសាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ ជំនាញវិស្វកម្មកម្មវិធី។
              បច្ចុប្បន្ន ខ្ញុំកំពុងសិក្សា Full-Stack Development នៅសាលា Master IT Cambodia ។
              ខ្ញុំចូលចិត្តសរសេរកូដ និងបង្កើតគេហទំព័រទំនើបៗ។
            </p>
            <div className="pt-1">
              <a
                href="#education"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectNav("Education");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.5)] transition hover:brightness-110"
              >
                <span>Learn More</span>
                <span>→</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-6 space-y-2.5 text-xs sm:text-[13px]">
            {PERSONAL_INFO.map((row) => (
              <div key={row.label} className="flex items-center gap-2.5">
                <span className="text-purple-400">▸</span>
                <span className="w-20 font-medium text-slate-400">{row.label}</span>
                <span className="text-slate-500">:</span>
                <span className="font-medium text-slate-100 truncate">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}