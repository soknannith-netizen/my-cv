import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_PROFILE_IMAGE,
  PERSONAL_INFO,
  PROJECTS,
  SKILLS_LEFT,
  SKILLS_RIGHT,
} from "../data/portfolioData";

export default function Modals({
  profileImage = DEFAULT_PROFILE_IMAGE,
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

  const handleDownloadWebsiteStyleCV = () => {
    const activePhotoSrc = profileImage || DEFAULT_PROFILE_IMAGE;

    const renderSkillRow = (s) => `
      <div class="skill-item">
        <div class="skill-head">
          <span>${s.name}</span>
          <span>${s.percent}%</span>
        </div>
        <div class="bar-bg">
          <div class="bar-fill" style="width:${s.percent}%"></div>
        </div>
      </div>
    `;

    const cvHtml = `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nit Soknan - Portfolio CV</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      color-adjust: exact !important;
    }
    @page {
      size: A4;
      margin: 10mm;
    }
    html, body {
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      background-color: #070612 !important;
      color: #ffffff !important;
      padding: 24px 16px;
      position: relative;
      overflow-x: hidden;
    }
    .glow-1 {
      position: fixed;
      top: -120px;
      left: -120px;
      width: 480px;
      height: 420px;
      border-radius: 999px;
      background: rgba(126, 34, 206, 0.35);
      filter: blur(130px);
      pointer-events: none;
      z-index: 0;
    }
    .glow-2 {
      position: fixed;
      bottom: -120px;
      right: -80px;
      width: 520px;
      height: 360px;
      border-radius: 999px;
      background: rgba(109, 40, 217, 0.35);
      filter: blur(130px);
      pointer-events: none;
      z-index: 0;
    }
    .wrap {
      position: relative;
      z-index: 1;
      max-width: 1040px;
      margin: 0 auto;
    }
    .top-actions {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 16px;
    }
    .btn-print {
      background: linear-gradient(90deg, #7c3aed, #6d28d9) !important;
      color: #ffffff !important;
      border: 1px solid rgba(196, 181, 253, 0.35);
      padding: 9px 18px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 0 20px rgba(124, 58, 237, 0.5);
    }
    .card {
      background: linear-gradient(135deg, #140e29 0%, #0b0a17 100%) !important;
      border: 1px solid rgba(168, 85, 247, 0.25);
      border-radius: 24px;
      padding: 24px;
      margin-bottom: 18px;
      box-shadow: 0 12px 45px rgba(0, 0, 0, 0.65);
      break-inside: avoid;
    }
    .hero {
      display: grid;
      grid-template-columns: 1.45fr 1fr;
      gap: 24px;
      align-items: center;
    }
    .hello { font-size: 20px; font-weight: 600; color: #f1f5f9 !important; margin-bottom: 8px; }
    .name { font-size: 46px; font-weight: 800; line-height: 1.1; margin-bottom: 10px; color: #ffffff !important; }
    .name span { color: #a855f7 !important; }
    .role { font-size: 18px; font-weight: 700; color: #e2e8f0 !important; margin-bottom: 12px; }
    .bio { font-size: 14px; line-height: 1.75; color: #cbd5e1 !important; }
    .stats {
      display: flex;
      gap: 28px;
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
    }
    .stat-num { font-size: 20px; font-weight: 800; color: #ffffff !important; }
    .stat-lbl { font-size: 12px; color: #94a3b8 !important; }
    .avatar-box { display: flex; justify-content: center; }
    .avatar-ring {
      width: 210px;
      height: 210px;
      border-radius: 999px;
      padding: 5px;
      background: linear-gradient(180deg, #a855f7, #1e1b4b) !important;
      box-shadow: 0 0 45px rgba(124, 58, 237, 0.5);
    }
    .avatar-img {
      width: 100%;
      height: 100%;
      border-radius: 999px;
      object-fit: cover;
      object-position: top;
      background-color: #ffffff !important;
      display: block;
    }
    h2.sec-title {
      font-size: 20px;
      font-weight: 700;
      color: #ffffff !important;
      margin-bottom: 14px;
    }
    .about-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 24px;
      align-items: start;
    }
    .khmer-bio { font-size: 14px; line-height: 1.9; color: #cbd5e1 !important; }
    .info-row { font-size: 13px; color: #e2e8f0 !important; margin-bottom: 8px; }
    .info-lbl { color: #94a3b8 !important; display: inline-block; width: 92px; }
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1.45fr;
      gap: 18px;
    }
    .edu-item { margin-bottom: 14px; }
    .edu-period { font-size: 12px; color: #c084fc !important; font-weight: 600; }
    .edu-school { font-size: 14px; font-weight: 700; color: #ffffff !important; }
    .edu-major { font-size: 12px; color: #94a3b8 !important; }
    .skills-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px 20px;
    }
    .skill-head {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #e2e8f0 !important;
      margin-bottom: 5px;
    }
    .bar-bg {
      height: 6px;
      border-radius: 999px;
      background-color: rgba(255, 255, 255, 0.14) !important;
      overflow: hidden;
    }
    .bar-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #7c3aed, #a855f7) !important;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }
    .proj-card {
      background-color: #0d0b1a !important;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 16px;
      padding: 14px;
    }
    .proj-title { font-size: 14px; font-weight: 700; color: #ffffff !important; margin-bottom: 6px; }
    .proj-desc { font-size: 12px; color: #94a3b8 !important; line-height: 1.55; margin-bottom: 10px; }
    .tag {
      display: inline-block;
      font-size: 10px;
      color: #e9d5ff !important;
      background-color: rgba(168, 85, 247, 0.22) !important;
      border: 1px solid rgba(192, 132, 252, 0.35);
      border-radius: 6px;
      padding: 2px 8px;
      margin-right: 4px;
    }
    .footer-card {
      background: linear-gradient(90deg, #130e27 0%, #0f0c20 50%, #15102b 100%) !important;
      border: 1px solid rgba(168, 85, 247, 0.22);
      border-radius: 16px;
      padding: 16px 20px;
      break-inside: avoid;
    }
    .footer-box {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      font-size: 12px;
      color: #e2e8f0 !important;
    }
    .footer-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .footer-title { font-size: 15px; font-weight: 700; color: #ffffff !important; }
    .footer-sub { font-size: 11px; color: #94a3b8 !important; }
    .footer-contacts {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
      color: #e2e8f0 !important;
    }
    .footer-badges {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .badge-circle {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background-color: rgba(255, 255, 255, 0.06) !important;
      color: #e2e8f0 !important;
      font-size: 11px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .badge-cta {
      background: linear-gradient(90deg, #7c3aed, #6d28d9) !important;
      color: #ffffff !important;
      padding: 7px 14px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
    }
    .copyright {
      margin-top: 16px;
      text-align: center;
      font-size: 12px;
      color: #94a3b8 !important;
    }
    .copyright strong { color: #ffffff !important; }
    .copyright .tech { color: #d8b4fe !important; }
    .copyright .heart { color: #f43f5e !important; }
    @media (max-width: 768px) {
      .hero, .about-grid, .two-col, .skills-grid, .projects-grid {
        grid-template-columns: 1fr;
      }
    }
    @media print {
      .top-actions { display: none !important; }
      html, body {
        padding: 0 !important;
        background-color: #070612 !important;
      }
    }
  </style>
</head>
<body>
  <div class="glow-1"></div>
  <div class="glow-2"></div>
  <div class="wrap">
    <div class="top-actions">
      <button class="btn-print" onclick="window.print()">🖨 Print / Save PDF</button>
    </div>

    <section class="card hero">
      <div>
        <div class="hello">Hello, I&apos;m 👋</div>
        <div class="name">Nit <span>Soknan</span></div>
        <div class="role">&lt;/&gt; Full-Stack Developer</div>
        <p class="bio">
          I&apos;m a <strong>2nd year</strong> student at <strong>BELTEI International University</strong>,
          studying <strong>Software Engineering</strong>, and currently learning
          <strong>Full-Stack Development</strong> at <strong>Master IT Cambodia</strong>.
        </p>
        <div class="stats">
          <div><div class="stat-num">2+</div><div class="stat-lbl">Years Study</div></div>
          <div><div class="stat-num">3+</div><div class="stat-lbl">Projects</div></div>
          <div><div class="stat-num">8+</div><div class="stat-lbl">Skills</div></div>
        </div>
      </div>
      <div class="avatar-box">
        <div class="avatar-ring">
          <img src="${activePhotoSrc}" alt="Profile" class="avatar-img" />
        </div>
      </div>
    </section>

    <section class="card about-grid">
      <div>
        <h2 class="sec-title">About Me</h2>
        <p class="khmer-bio">
          ខ្ញុំជានិស្សិតឆ្នាំទី2 នៅសាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ ជំនាញវិស្វកម្មកម្មវិធី។
          បច្ចុប្បន្ន ខ្ញុំកំពុងសិក្សា Full-Stack Development នៅសាលា Master IT Cambodia ។
          ខ្ញុំចូលចិត្តសរសេរកូដ និងបង្កើតគេហទំព័រទំនើបៗ។
        </p>
      </div>
      <div>
        <h2 class="sec-title">Personal Info</h2>
        ${PERSONAL_INFO.map(
          (item) => `<div class="info-row"><span class="info-lbl">${item.label}</span>: <strong>${item.value}</strong></div>`
        ).join("")}
      </div>
    </section>

    <section class="two-col">
      <div class="card">
        <h2 class="sec-title">🎓 Education</h2>
        <div class="edu-item">
          <div class="edu-period">2023 – Present</div>
          <div class="edu-school">BELTEI International University</div>
          <div class="edu-major">Software Engineering</div>
        </div>
        <div class="edu-item">
          <div class="edu-period">2024 – Present</div>
          <div class="edu-school">Master IT Cambodia</div>
          <div class="edu-major">Full-Stack Development</div>
        </div>
      </div>

      <div class="card">
        <h2 class="sec-title">📊 My Skills</h2>
        <div class="skills-grid">
          ${[...SKILLS_LEFT, ...SKILLS_RIGHT].map(renderSkillRow).join("")}
        </div>
      </div>
    </section>

    <section class="card">
      <h2 class="sec-title">📁 My Projects</h2>
      <div class="projects-grid">
        ${PROJECTS.map(
          (p) => `
          <div class="proj-card">
            <div class="proj-title">${p.title}</div>
            <p class="proj-desc">${p.details}</p>
            <div>${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          </div>`
        ).join("")}
      </div>
    </section>

    <footer>
      <div class="footer-card footer-box">
        <div class="footer-left">
          <span>✈</span>
          <div>
            <div class="footer-title">Get In Touch</div>
            <div class="footer-sub">ទាក់ទងមកកាន់ខ្ញុំតាមរយៈ៖</div>
          </div>
        </div>
        <div class="footer-contacts">
          <span>✉ soknannith@gmail.com</span>
          <span>📞 +855 86 486 972</span>
          <span>📍 Phnom Penh, Cambodia</span>
        </div>
        <div class="footer-badges">
          <span class="badge-circle">GH</span>
          <span class="badge-circle">f</span>
          <span class="badge-circle">✈</span>
          <span class="badge-circle">in</span>
          <span class="badge-cta">Let&apos;s Work Together →</span>
        </div>
      </div>
      <div class="copyright">
        © 2026 <strong>Nit Soknan</strong>. All rights reserved. | Built with
        <strong class="tech">React &amp; Tailwind CSS</strong>
        <span class="heart">❤</span>
      </div>
    </footer>
  </div>
</body>
</html>`;

    const blob = new Blob([cvHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Nit_Soknan_Website_CV.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onCloseCV();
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
            className="w-full max-w-md rounded-2xl border border-purple-400/30 bg-[#120e24] p-6 text-center shadow-2xl"
          >
            <h3 className="text-lg font-bold text-white">Nit Soknan — CV</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              Save File CV ទាំងមូលជាមួយរចនាបថពណ៌ស្វាយងងឹតដូចក្នុងវេបសាយ។
            </p>
            <div className="mt-5 flex justify-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadWebsiteStyleCV}
                className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(124,58,237,0.5)] hover:bg-purple-500"
              >
                ⬇ Save Full CV
              </button>
              <button
                type="button"
                onClick={onCloseCV}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-xs text-slate-300 hover:bg-white/5"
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