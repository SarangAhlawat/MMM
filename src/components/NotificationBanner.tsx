import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Sparkles, X, Bell } from "lucide-react";
import { useState, useEffect } from "react";

export function NotificationBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(0);

  const notifications = [
    {
      type: "ritual",
      message: "It's 11:11! ✨ Take a moment to set your cosmic intention",
      action: "Make a Wish",
      color: "from-[#fbbf24] to-[#f59e0b]"
    },
    {
      type: "prompt",
      message: "What skill are you practicing this week? Share in the Lounge!",
      action: "Share Now",
      color: "from-[#14b8a6] to-[#0d9488]"
    },
    {
      type: "checkin",
      message: "Weekly check-in ready! Reflect on your growth (+100 XP)",
      action: "Check In",
      color: "from-[#7c3aed] to-[#4c1d95]"
    }
  ];

  useEffect(() => {
    // Show notification after a delay
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    // Rotate notifications
    const rotateTimer = setInterval(() => {
      setCurrentNotification((prev) => (prev + 1) % notifications.length);
    }, 15000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(rotateTimer);
    };
  }, []);

  if (!isVisible) return null;

  const notification = notifications[currentNotification];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="fixed top-20 left-1/2 -translate-x-1/2 z-40 max-w-2xl w-full px-4"
      >
        <div className={`bg-gradient-to-r ${notification.color} p-[2px] rounded-lg shadow-2xl`}>
          <div className="bg-[#0a0118]/95 backdrop-blur-md rounded-lg p-4 flex items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                {notification.type === "ritual" ? (
                  <Sparkles className="w-6 h-6 text-[#fbbf24]" />
                ) : (
                  <Bell className="w-6 h-6 text-[#14b8a6]" />
                )}
              </motion.div>
              
              <p className="text-[#f8f7ff] flex-1">
                {notification.message}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] hover:from-[#6d28d9] hover:to-[#3b0764] text-white"
              >
                {notification.action}
              </Button>
              
              <button
                onClick={() => setIsVisible(false)}
                className="text-[#a78bfa] hover:text-[#f8f7ff] transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
