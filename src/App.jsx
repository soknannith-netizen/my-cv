import { useState } from "react";
import { DEFAULT_PROFILE_IMAGE } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EducationSkills from "./components/EducationSkills";
import ProjectsSection from "./components/ProjectsSection";
import FooterContact from "./components/FooterContact";
import Modals from "./components/Modals";

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [profileImage, setProfileImage] = useState(DEFAULT_PROFILE_IMAGE);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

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
        onUploadProfile={setProfileImage}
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