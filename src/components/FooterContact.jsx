export default function FooterContact({ onOpenContact }) {
  return (
    <footer id="contact" className="pt-4 pb-8">
      <div className="rounded-2xl border border-purple-500/20 bg-linear-to-r from-[#130e27]/95 via-[#0f0c20]/95 to-[#15102b]/95 px-5 py-4 shadow-lg">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl text-purple-400">✈</span>
            <div>
              <div className="text-base font-bold text-white leading-tight">Get In Touch</div>
              <div className="text-xs text-slate-400">ទាក់ទងមកកាន់ខ្ញុំតាមរយៈ៖</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-200 lg:border-x lg:border-white/10 lg:px-6">
            <a
              href="mailto:sovann.dara@gmail.com"
              className="flex items-center gap-2 hover:text-purple-300"
            >
              <span className="text-purple-400">✉</span>
              <span>soknannith@gmail.com</span>
            </a>
            <a href="tel:+85512345678" className="flex items-center gap-2 hover:text-purple-300">
              <span className="text-purple-400">📞</span>
              <span>+855 86 486 972</span>
            </a>
            <div className="flex items-center gap-2">
              <span className="text-purple-400">📍</span>
              <span>Phnom Penh, Cambodia</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {["GH", "f", "✈", "in"].map((icon, idx) => (
              <button
                key={idx}
                type="button"
                onClick={onOpenContact}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-slate-200 transition hover:border-purple-400/50 hover:bg-purple-600/30"
              >
                {icon}
              </button>
            ))}

            <button
              type="button"
              onClick={onOpenContact}
              className="ml-1 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#7C3AED] to-[#6D28D9] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.55)] transition hover:brightness-110"
            >
              <span>Let&apos;s Work Together</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 text-center text-xs text-slate-400">
        © 2026 <strong className="font-semibold text-white">Nit Soknan</strong>. All rights
        reserved. | Built with{" "}
        <strong className="font-semibold text-purple-300">React &amp; Tailwind CSS</strong>{" "}
        <span className="text-rose-500">❤</span>
      </div>
    </footer>
  );
}