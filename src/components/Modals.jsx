import { useEffect, useRef, useState } from "react";

export default function Modals({
  selectedProject,
  onCloseProject,
  contactOpen,
  onCloseContact,
  cvModalOpen,
  onCloseCV,
}) {
  const [sentSuccess, setSentSuccess] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    setSentSuccess(true);
    timerRef.current = setTimeout(() => {
      setSentSuccess(false);
      onCloseContact();
    }, 1500);
  };

  return (
    <>
      {selectedProject && (
        <div
          onClick={onCloseProject}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-purple-400/30 bg-[#120e24] p-6 shadow-2xl"
          >
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="h-44 w-full rounded-xl object-cover mb-4"
            />
            <h3 className="text-lg font-bold text-white">{selectedProject.title}</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {selectedProject.details}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-purple-400/30 bg-purple-500/20 px-2.5 py-0.5 text-xs text-purple-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={onCloseProject}
              className="mt-6 w-full rounded-xl bg-purple-600 py-2 text-sm font-semibold text-white hover:bg-purple-500"
            >
              បិទ (Close)
            </button>
          </div>
        </div>
      )}

      {contactOpen && (
        <div
          onClick={onCloseContact}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-purple-400/30 bg-[#120e24] p-6 shadow-2xl"
          >
            <h3 className="text-lg font-bold text-white">ផ្ញើសារមកកាន់ Nit Soknan</h3>
            {sentSuccess ? (
              <div className="my-8 rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-4 text-center text-sm text-emerald-300">
                បានផ្ញើសារដោយជោគជ័យ!
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="mt-4 space-y-3">
                <input
                  required
                  type="text"
                  placeholder="ឈ្មោះរបស់អ្នក"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-purple-400 focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="អ៊ីមែលរបស់អ្នក"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-purple-400 focus:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="សរសេរសារ..."
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-purple-400 focus:outline-none"
                />
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-purple-600 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
                  >
                    ផ្ញើសារ
                  </button>
                  <button
                    type="button"
                    onClick={onCloseContact}
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5"
                  >
                    បោះបង់
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {cvModalOpen && (
        <div
          onClick={onCloseCV}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-purple-400/30 bg-[#120e24] p-6 text-center shadow-2xl"
          >
            <h3 className="text-lg font-bold text-white">Nit Soknan — CV</h3>
            <p className="mt-2 text-xs text-slate-300">
              Full-Stack Developer | Software Engineering Student at BELTEI International University
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  window.print();
                  onCloseCV();
                }}
                className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={onCloseCV}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs text-slate-300 hover:bg-white/5"
              >
                បិទ
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}