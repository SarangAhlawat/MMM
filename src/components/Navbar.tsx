import { Sparkles, Crown, MessageCircle, Home, LayoutDashboard } from "lucide-react";
import { Button } from "./ui/button";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const isLoggedIn = ['dashboard', 'lounge', 'leaderboard', 'mentor-browser'].includes(currentPage);
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-[#0a0118]/95 to-transparent backdrop-blur-sm border-b border-purple-500/20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate(isLoggedIn ? 'dashboard' : 'home')}
          className="flex items-center gap-2 group"
        >
          <Sparkles className="w-6 h-6 text-[#fbbf24] group-hover:rotate-12 transition-transform" />
          <span className="bg-gradient-to-r from-[#fbbf24] to-[#14b8a6] bg-clip-text text-transparent">
            Manifest. Match. Mentor.
          </span>
        </button>

        <div className="flex items-center gap-4">
          {currentPage === 'home' && (
            <>
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('login')}
                className="text-[#f8f7ff] hover:text-[#fbbf24] transition-colors"
              >
                Login
              </Button>
              <Button 
                onClick={() => onNavigate('register')}
                className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white shadow-lg shadow-purple-500/50"
              >
                Join the Portal
              </Button>
            </>
          )}
          
          {isLoggedIn && (
            <>
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('dashboard')}
                className={`text-[#f8f7ff] hover:text-[#fbbf24] transition-colors ${currentPage === 'dashboard' ? 'text-[#fbbf24]' : ''}`}
              >
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('lounge')}
                className={`text-[#f8f7ff] hover:text-[#fbbf24] transition-colors ${currentPage === 'lounge' ? 'text-[#fbbf24]' : ''}`}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Lounge
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('leaderboard')}
                className={`text-[#f8f7ff] hover:text-[#fbbf24] transition-colors ${currentPage === 'leaderboard' ? 'text-[#fbbf24]' : ''}`}
              >
                <Crown className="w-4 h-4 mr-2" />
                Leaderboard
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('home')}
                className="text-[#f8f7ff] hover:text-[#fbbf24] transition-colors"
              >
                Logout
              </Button>
            </>
          )}
          
          {currentPage === 'admin' && (
            <Button 
              variant="ghost" 
              onClick={() => onNavigate('home')}
              className="text-[#f8f7ff] hover:text-[#fbbf24] transition-colors"
            >
              Logout
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
