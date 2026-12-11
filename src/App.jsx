import { useEffect, useState } from "react";
import { DEFAULT_PROFILE_IMAGE } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EducationSkills from "./components/EducationSkills";
import ProjectsSection from "./components/ProjectsSection";
import FooterContact from "./components/FooterContact";
import Modals from "./components/Modals";

const PROFILE_STORAGE_KEY = "nit_soknan_portfolio_profile_image";

function prepareFullImageDataUrl(dataUrl, maxDimension = 1000) {
  return new Promise((resolve) => {
    if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) {
      resolve(dataUrl);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const origW = img.naturalWidth || img.width || 1;
      const origH = img.naturalHeight || img.height || 1;
      const ratio = Math.min(1, maxDimension / Math.max(origW, origH));
      const targetW = Math.max(1, Math.round(origW * ratio));
      const targetH = Math.max(1, Math.round(origH * ratio));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      const isPng = dataUrl.startsWith("data:image/png");
      if (!isPng) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetW, targetH);
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      resolve(canvas.toDataURL(isPng ? "image/png" : "image/jpeg", 0.95));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [profileImage, setProfileImage] = useState(() => {
    try {
      return localStorage.getItem(PROFILE_STORAGE_KEY) || DEFAULT_PROFILE_IMAGE;
    } catch {
      return DEFAULT_PROFILE_IMAGE;
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleProfileUpload = async (newImage) => {
    const fullImage = await prepareFullImageDataUrl(newImage);
    setProfileImage(fullImage);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, fullImage);
    } catch {
      // ignore localStorage quota errors for very large images
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, profileImage);
    } catch {
      // ignore localStorage quota errors
    }
  }, [profileImage]);

  const isHome = activeNav === "Home";

  return (
    <div className="min-h-screen bg-[#070612] text-white selection:bg-purple-600 selection:text-white relative overflow-x-hidden font-sans">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-28 -left-24 h-105 w-130 rounded-full bg-purple-700/35 blur-[130px]" />
        <div className="absolute top-20 right-[12%] h-115 w-115 rounded-full bg-violet-600/25 blur-[140px]" />
        <div className="absolute top-[52%] -left-28 h-85 w-95 rounded-full bg-purple-800/30 blur-[120px]" />
        <div className="absolute -bottom-24 inset-x-0 mx-auto h-65 w-6/7 rounded-full bg-purple-700/35 blur-[130px]" />
      </div>

      <Navbar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onOpenCV={() => setCvModalOpen(true)}
        onUploadProfile={handleProfileUpload}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 min-h-[70vh]">
        {!isHome && (
          <div className="pt-5 pb-1 flex items-center justify-between">
            <span className="text-xs font-medium text-purple-300/90">
              កំពុងមើលផ្នែក៖ <strong className="text-white">{activeNav}</strong>
            </span>
            <button
              type="button"
              onClick={() => setActiveNav("Home")}
              className="rounded-full border border-purple-400/30 bg-purple-600/15 px-3.5 py-1 text-xs text-purple-200 transition hover:bg-purple-600/30"
            >
              ← មើលទំព័រដើម (All)
            </button>
          </div>
        )}

        {isHome && (
          <HeroSection
            profileImage={profileImage}
            onSelectNav={setActiveNav}
            onOpenContact={() => setContactOpen(true)}
          />
        )}

        {(isHome || activeNav === "About") && (
          <AboutSection
            profileImage={profileImage}
            onSelectNav={setActiveNav}
          />
        )}

        <EducationSkills
          showEducation={isHome || activeNav === "Education"}
          showSkills={isHome || activeNav === "Skills"}
        />

        {(isHome || activeNav === "Projects") && (
          <ProjectsSection onSelectProject={setSelectedProject} />
        )}

        {(isHome || activeNav === "Contact") && (
          <FooterContact onOpenContact={() => setContactOpen(true)} />
        )}
      </main>

      <Modals
        profileImage={profileImage}
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
        contactOpen={contactOpen}
        onCloseContact={() => setContactOpen(false)}
        cvModalOpen={cvModalOpen}
        onCloseCV={() => setCvModalOpen(false)}
      />
    </div>
  );
}