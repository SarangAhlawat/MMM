import { useState } from "react";
import { CosmicBackground } from "./components/CosmicBackground";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/LandingPage";
import { RegistrationPage } from "./components/RegistrationPage";
import { LoginPage } from "./components/LoginPage";
import { Dashboard } from "./components/Dashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { MentorBrowser } from "./components/MentorBrowser";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { CosmicLounge } from "./components/CosmicLounge";
import { Leaderboard } from "./components/Leaderboard";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [showOnboarding, setShowOnboarding] = useState(false);

  const handleNavigate = (page: string) => {
    // Show onboarding when logging in for first time
    if (page === 'dashboard' && currentPage === 'login') {
      setShowOnboarding(true);
    } else {
      setCurrentPage(page);
    }
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    setCurrentPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0a0118] text-[#f8f7ff] overflow-x-hidden">
      <CosmicBackground />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      
      {currentPage === 'home' && <LandingPage onNavigate={handleNavigate} />}
      {currentPage === 'register' && <RegistrationPage onNavigate={handleNavigate} />}
      {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
      {currentPage === 'mentor-browser' && <MentorBrowser onNavigate={handleNavigate} />}
      {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
      {currentPage === 'lounge' && <CosmicLounge />}
      {currentPage === 'leaderboard' && <Leaderboard />}
      {currentPage === 'admin' && <AdminDashboard />}
      
      {showOnboarding && <OnboardingFlow onComplete={handleOnboardingComplete} />}
      
      <Toaster />
    </div>
  );
}
